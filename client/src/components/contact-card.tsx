import { type Contact } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Phone, MapPin, Star } from "lucide-react";

interface ContactCardProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
}

export default function ContactCard({ contact, onEdit, onDelete }: ContactCardProps) {
  const categoryColors = {
    personal: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
    work: "bg-primary/10 text-primary",
    family: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
    friend: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  };

  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer group" data-testid={`card-contact-${contact.id}`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          {contact.profilePicture ? (
            <img 
              src={contact.profilePicture} 
              alt={`${contact.name} profile`}
              className="w-12 h-12 rounded-full object-cover border-2 border-border"
              data-testid={`img-profile-${contact.id}`}
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center border-2 border-border">
              <span className="text-lg font-medium text-muted-foreground">
                {contact.name.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          
          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
            <Button 
              variant="ghost" 
              size="icon"
              className="h-8 w-8"
              onClick={() => onEdit(contact)}
              data-testid={`button-edit-${contact.id}`}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive"
              onClick={() => onDelete(contact)}
              data-testid={`button-delete-${contact.id}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <h3 className="font-semibold text-foreground mb-1" data-testid={`text-name-${contact.id}`}>
          {contact.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-3" data-testid={`text-email-${contact.id}`}>
          {contact.email}
        </p>
        
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span data-testid={`text-phone-${contact.id}`}>{contact.phone}</span>
          </div>
          {contact.address && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span data-testid={`text-address-${contact.id}`}>{contact.address}</span>
            </div>
          )}
        </div>
        
        <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
          <Badge 
            className={categoryColors[contact.category as keyof typeof categoryColors]}
            data-testid={`badge-category-${contact.id}`}
          >
            {contact.category}
          </Badge>
          <Button 
            variant="ghost" 
            size="icon"
            className={`h-8 w-8 ${contact.isFavorite === "true" ? "text-yellow-500" : "text-muted-foreground"}`}
            data-testid={`button-favorite-${contact.id}`}
          >
            <Star className={`h-4 w-4 ${contact.isFavorite === "true" ? "fill-current" : ""}`} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
