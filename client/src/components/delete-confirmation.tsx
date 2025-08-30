import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

interface DeleteConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  contactName: string;
  isLoading?: boolean;
}

export default function DeleteConfirmation({ 
  isOpen, 
  onClose, 
  onConfirm, 
  contactName, 
  isLoading 
}: DeleteConfirmationProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm" data-testid="dialog-delete-confirmation">
        <div className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center">
              <AlertTriangle className="text-destructive h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Delete Contact</h3>
              <p className="text-sm text-muted-foreground">This action cannot be undone.</p>
            </div>
          </div>
          
          <p className="text-sm mb-6" data-testid="text-confirmation-message">
            Are you sure you want to delete{" "}
            <span className="font-medium" data-testid="text-contact-name">
              {contactName}
            </span>
            ? This will permanently remove the contact from your address book.
          </p>
          
          <div className="flex gap-3">
            <Button 
              type="button" 
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={isLoading}
              data-testid="button-cancel-delete"
            >
              Cancel
            </Button>
            <Button 
              type="button" 
              variant="destructive"
              onClick={onConfirm}
              className="flex-1"
              disabled={isLoading}
              data-testid="button-confirm-delete"
            >
              {isLoading ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
