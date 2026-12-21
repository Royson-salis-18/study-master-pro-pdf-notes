// StudyMaster Pro - PDF Utilities

async function extractTextFromPDF(file) {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
        let text = '';
        
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            text += content.items.map(item => item.str).join(' ') + '\n';
        }
        
        return text;
    } catch (error) {
        console.error('Error extracting text from PDF:', error);
        throw new Error(`Failed to extract text from PDF: ${error.message}`);
    }
}

// Enhanced PDF processing with better error handling
async function processPDFFile(file) {
    try {
        // Validate file size (max 50MB)
        if (file.size > 50 * 1024 * 1024) {
            throw new Error('File size too large. Maximum size is 50MB.');
        }
        
        // Validate file type
        if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
            throw new Error('Invalid file type. Only PDF files are supported.');
        }
        
        const text = await extractTextFromPDF(file);
        
        if (!text || text.trim().length === 0) {
            throw new Error('No text content found in PDF. The file might be image-based or corrupted.');
        }
        
        return text;
    } catch (error) {
        console.error('PDF processing error:', error);
        throw error;
    }
}

// PDF metadata extraction (for future use)
async function extractPDFMetadata(file) {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
        
        const metadata = {
            numPages: pdf.numPages,
            fileName: file.name,
            fileSize: file.size,
            uploadDate: new Date().toISOString()
        };
        
        return metadata;
    } catch (error) {
        console.error('Error extracting PDF metadata:', error);
        return null;
    }
}

// PDF page count validation
async function validatePDFPages(file, maxPages = 100) {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
        
        if (pdf.numPages > maxPages) {
            throw new Error(`PDF has too many pages (${pdf.numPages}). Maximum allowed is ${maxPages} pages.`);
        }
        
        return pdf.numPages;
    } catch (error) {
        console.error('PDF validation error:', error);
        throw error;
    }
} 