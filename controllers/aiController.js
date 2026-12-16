const { GoogleGenAI } = require('@google/genai');
const Employee = require('../models/Employee');
const Department = require('../models/Department');
const Project = require('../models/Project');

// تهيئة مكتبة Gemini باستخدام المفتاح من ملف .env
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const askCompanyAssistant = async (req, res, next) => {
    try {
        const { question } = req.body;
        if (!question) {
            return res.status(400).json({ message: 'Please provide a question' });
        }

        // 1. جلب بيانات الشركة من MongoDB (مع استبعاد الباسورد تماماً للأمان)
        const [employees, departments, projects] = await Promise.all([
            Employee.find().select('name position role salary department').populate('department', 'name'),
            Department.find().select('name location'),
            Project.find().populate('employees', 'name position')
        ]);

        // 2. تجهيز البيانات كـ Context للنموذج
        const companyContext = JSON.stringify({
            employees,
            departments,
            projects
        });

        // 3. كتابة الـ Prompt وتوجيه النموذج للإجابة من البيانات فقط
        const prompt = `
        You are an intelligent HR and Operations Assistant for a company.
        Answer the manager's question based ONLY on the following live company database records.
        Be concise, accurate, and reply in the same language as the question (Arabic or English).
        If the information is not available in the data, clearly state that.

        Company Data:
        ${companyContext}

        Manager's Question: ${question}
        `;

        // 4. إرسال الطلب لنموذج Gemini
        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: prompt,
        });

        res.status(200).json({
            question,
            answer: response.text
        });

    } catch (error) {
        next(error);
    }
};

module.exports = { askCompanyAssistant };
