const { GoogleGenAI } = require('@google/genai');
const Employee = require('../models/Employee');
const Department = require('../models/Department');
const Project = require('../models/Project');
const PDFParse = require('pdf-parse');
const PolicyChunk = require('../models/PolicyChunk');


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

const splitTextIntoChunks = (text, chunkSize = 500,overlap=100) => {
    const chunks=[];
    let start=0;
    while(start<text.length){
        const end=start+chunkSize
        chunks.push(text.slice(start,end).trim());
        start+=chunkSize-overlap;
    }
    return chunks.filter(chunk=>chunk.length>20);
}
const cosineSimilarity = (vecA, vecB) => {
    let dotProduct = 0.0;
    let normA = 0.0;
    let normB = 0.0;
    for (let i = 0; i < vecA.length; i++) {
        dotProduct += vecA[i] * vecB[i];
        normA += vecA[i] * vecA[i];
        normB += vecB[i] * vecB[i];
    }
   
     return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
};

const uploadPolicyPdf = async (req, res, next) => {
try {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
    }
    const pdfData = await PDFParse(req.file.buffer);
    const chunks = splitTextIntoChunks(pdfData.text);
    await PolicyChunk.deleteMany({fileName:req.file.originalname});
    for (const chunkText of chunks) {
        const embedRes  = await ai.models.embedContent({    
            model: 'gemini-embedding-001',
            contents: chunkText,
        });
           const vectorValues = embedRes.embedding?.values || embedRes.embeddings?.[0]?.values;

            await PolicyChunk.create({
                fileName: req.file.originalname,
                content: chunkText,
                embedding: vectorValues
            });
  
    }
    res.status(200).json({ message: 'Policy document uploaded and processed successfully' });
} catch (error) {
    next(error);
}
}

const askPolicyAssistant = async (req, res, next) => {
    try {
        const {question}=req.body;
        if(!question){
            return res.status(400).json({message:'Please provide a question'});
        }
        const queryEmbedRes =await ai.models.embedContent({
            model:'gemini-embedding-001',
            contents:question,
        });
        const queryVector = queryEmbedRes.embedding?.values || queryEmbedRes.embeddings?.[0]?.values;
        const allChunks  =await PolicyChunk.find();
        if(allChunks.length===0){
            return res.status(404).json({message:'No policy documents found. Please upload a policy document first.'});
        }
        const topChunks =  allChunks
            .map(chunk => ({
                content: chunk.content,
                score: cosineSimilarity(queryVector, chunk.embedding)
            }))
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);
             const context = topChunks.map(chunk => chunk.content).join('\n\n');
        const prompt =  `
        You are an HR Policy Assistant. Answer the employee's question using ONLY the policy excerpts below.
        Reply in the same language as the question. If the answer is not in the excerpts, say you don't have that information.

        Policy Excerpts:
        ${context}

        Employee Question: ${question}
        `;
        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: prompt,   
        }); 
         res.status(200).json({
            question,
            answer: response.text,
            sourcesUsed: topChunks.length
        });

    } catch (error) {
        next(error);
    } 
}

module.exports = { askCompanyAssistant, uploadPolicyPdf , askPolicyAssistant };
