"use client";
import { useState, useRef, ChangeEvent, DragEvent } from "react";
import { Header } from "@/components/navigation/header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockDocuments } from "@/lib/mock-data";
import { Document, UploadedFile } from "@/lib/types";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  FileText,
  Upload,
  Download,
  Delete,
  Trash2,
  Search,
  Filter,
  Eye,
  X,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { validateFile } from "@/app/(app)/documents/page";
import DocumentsGrid from "./documents-grid";

const UploadDocuments = () => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [documents, setDocuments] = useState<Document[]>(mockDocuments);
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedType, setSelectedType] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter the documents state instead

  const documentTypes = Array.from(new Set(documents.map((d) => d.type)));

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return;
    const newFiles: UploadedFile[] = Array.from(files).map((file) => ({
      file,
      id: `${file.name}-${Date.now()}-${Math.random()}`,
      progress: 0,
      status: "pending",
    }));

    const validatedFiles = newFiles.map((uploadFile) => {
      const validation = validateFile(uploadFile.file);
      if (!validation.valid) {
        return {
          ...uploadFile,
          status: "error" as const,
          error: validation.error,
        };
      }
      return uploadFile;
    });
    setUploadedFiles((prev) => [...prev, ...validatedFiles]);

    validatedFiles.forEach((uploadFile) => {
      if (uploadFile.status !== "error") {
        simulateUpload(uploadFile.id);
      }
    });
  };

  const simulateUpload = async (fileId: string) => {
    setUploadedFiles((prev) =>
      prev.map((f) =>
        f.id === fileId ? { ...f, status: "uploading" as const } : f,
      ),
    );

    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise((resolve) => setTimeout(resolve, 200));
      setUploadedFiles((prev) =>
        prev.map((f) => (f.id === fileId ? { ...f, progress } : f)),
      );
    }

    setUploadedFiles((prev) =>
      prev.map((f) =>
        f.id === fileId
          ? { ...f, status: "success" as const, progress: 100 }
          : f,
      ),
    );

    // FIXED: Add to documents state instead of pushing to filtered array
    const uploadedFile = uploadedFiles.find((f) => f.id === fileId);
    if (uploadedFile) {
      const newDocument: Document = {
        id: fileId,
        name: uploadedFile.file.name,
        type: uploadedFile.documentType || "other",
        iso_section: "Environmental Management",
        created_at: new Date().toISOString(),
        size: uploadedFile.file.size,
      };

      setDocuments((prev) => [...prev, newDocument]);
    }
  };

  const updateDocumentType = (fileId: string, type: string) => {
    setUploadedFiles((prev) =>
      prev.map((f) => (f.id === fileId ? { ...f, documentType: type } : f)),
    );
    return type;
  };

  const removeFromUploadQueue = (fileId: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.iso_section.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === "" || doc.type === selectedType;
    return matchesSearch && matchesType;
  });

  const removeFile = (fileId: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== fileId));
    setDocuments((prev) => prev.filter((d) => d.id !== fileId));
  };

  const addToDocuments = (fileId: string) => {
    const uploadedFile = uploadedFiles.find((f) => f.id === fileId);

    if (uploadedFile && uploadedFile.status === "success") {
      const newDocument: Document = {
        id: fileId,
        name: uploadedFile.file.name,
        type: updateDocumentType(fileId, uploadedFile.documentType || "other"),
        iso_section: "Environmental Management",
        created_at: new Date().toISOString(),
        size: uploadedFile.file.size,
      };

      setDocuments((prev) => [...prev, newDocument]);

      removeFromUploadQueue(fileId);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  return (
    <div className="min-h-screen">
      <Header
        title="Documents"
        subtitle="Manage your environmental management documents"
      />
      <div className="p-8">
        {/* Upload Section */}
        <Card className="p-8 mb-8 border-2 border-dashed transition-all ">
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Upload className="w-6 h-6 text-primary" />
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-foreground mb-1">
                Upload Document
              </h3>
              <p className="text-sm text-muted-foreground">
                Drag and drop your files or click to browse
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Supported: PDF, DOC, DOCX, XLS, XLSX, JPG, PNG (Max 10MB)
              </p>
            </div>
            <Button
              onClick={() => fileInputRef.current?.click()}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Choose Files
            </Button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
            onChange={handleInputChange}
            className="hidden"
          />
        </Card>

        {/* Upload Progress Section */}
        {uploadedFiles.length > 0 && (
          <Card className="p-6 mb-8">
            <h3 className="font-semibold text-foreground mb-4">
              Uploading Files ({uploadedFiles.length})
            </h3>
            <div className="space-y-3">
              {uploadedFiles.map((uploadFile) => (
                <div
                  key={uploadFile.id}
                  className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
                >
                  <FileText className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium truncate">
                        {uploadFile.file.name}
                      </p>
                      <span className="text-xs text-muted-foreground ml-2">
                        {formatFileSize(uploadFile.file.size)}
                      </span>
                    </div>
                    {uploadFile.status === "uploading" && (
                      <div className="w-full bg-muted rounded-full h-1.5">
                        <div
                          className="bg-primary h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${uploadFile.progress}%` }}
                        />
                      </div>
                    )}
                    {uploadFile.status === "error" && (
                      <p className="text-xs text-red-500">{uploadFile.error}</p>
                    )}
                  </div>

                  <div className="mt-2 ml-11">
                    <Select
                      value={uploadFile.documentType || ""}
                      onValueChange={(value) =>
                        updateDocumentType(uploadFile.id, value)
                      }
                    >
                      <SelectTrigger className="w-[250px] h-9">
                        <SelectValue placeholder="Select document type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="CERTIFICATE">Certificate</SelectItem>
                        <SelectItem value="COMPLIANCE_REPORT">
                          Compliance Report
                        </SelectItem>
                        <SelectItem value="POLICY">Policy</SelectItem>
                        <SelectItem value="AUDIT_EVIDENCE">
                          Audit Evidence
                        </SelectItem>
                        <SelectItem value="OTHER">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-2">
                    {uploadFile.status === "uploading" && (
                      <Loader2 className="w-4 h-4 text-primary animate-spin" />
                    )}
                    {uploadFile.status === "success" && (
                      <CheckCircle
                        onClick={(e) => {
                          e.stopPropagation();
                          addToDocuments(uploadFile.id);
                        }}
                        className="w-4 h-4 text-green-500"
                      />
                    )}
                    {uploadFile.status === "error" && (
                      <AlertCircle className="w-4 h-4 text-red-500" />
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromUploadQueue(uploadFile.id);
                      }}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search documents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-input"
            />
          </div>
          <div className="flex gap-2">
            <Filter className="w-5 h-5 text-muted-foreground mt-2.5" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 border border-input rounded-md bg-background text-foreground"
            >
              <option value="">All Types</option>
              {documentTypes.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
        <DocumentsGrid
          filteredDocuments={filteredDocuments}
          removeFile={removeFile}
        />
      </div>
    </div>
  );
};

export default UploadDocuments;
