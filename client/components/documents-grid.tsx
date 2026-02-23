import React from "react";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Trash2, Download } from "lucide-react";
import { Document } from "@/lib/types";
import { UploadedFile } from "@/lib/types";
import { mockDocuments } from "@/lib/mock-data";

const DocumentsGrid = ({
  filteredDocuments,
  removeFile,
}: {
  filteredDocuments: Document[];
    removeFile: (fileId: string) => void;
} ) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredDocuments.length > 0 ? (
        filteredDocuments.map((doc) => (
          <Card
            key={doc.id}
            className="p-6 hover:shadow-lg transition-shadow flex flex-col"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xs font-medium px-2 py-1 bg-muted rounded capitalize">
                {doc.type}
              </span>
            </div>
            <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
              {doc.name}
            </h3>
            <p className="text-sm text-muted-foreground mb-1">
              ISO Section: {doc.iso_section}
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              {new Date(doc.created_at).toLocaleDateString()}
            </p>
            <div className="mt-auto flex gap-2">
              <Button
                onClick={() => removeFile(doc.id)}
                variant="outline"
                size="sm"
                className="flex-1 bg-red-900 hover:bg-red-900/90 text-white gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
              <Button variant="outline" size="sm" className="flex-1 gap-2">
                <Download className="w-4 h-4" />
                Download
              </Button>
            </div>
          </Card>
        ))
      ) : (
        <div className="col-span-full text-center py-12">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground">No documents found</p>
        </div>
      )}
    </div>
  );
};

export default DocumentsGrid;
