import UploadDocuments from "@/components/upload-documents";

export const validateFile = (
  file: File,
): { valid: boolean; error?: string } => {
  const maxSize = 10 * 1024 * 1024; // 10MB
  const allowedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "image/jpeg",
    "image/png",
  ];
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error:
        "Invalid file type. Only PDF, DOC, DOCX, XLS, XLSX, JPG, PNG allowed",
    };
  }
  if (file.size > maxSize) {
    return { valid: false, error: "File size exceeds 10MB limit" };
  }
  return { valid: true };
};

const DocumentsPage = () => {
  return <UploadDocuments />;
};

export default DocumentsPage;
