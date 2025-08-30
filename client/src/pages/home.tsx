import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { type Contact } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import Sidebar from "@/components/sidebar";
import ContactCard from "@/components/contact-card";
import ContactForm from "@/components/contact-form";
import DeleteConfirmation from "@/components/delete-confirmation";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Search, Filter, SortAsc, Grid3X3, Plus } from "lucide-react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch contacts
  const { data: contacts = [], isLoading } = useQuery<Contact[]>({
    queryKey: ["/api/contacts"],
  });

  // Search contacts
  const { data: searchResults = [] } = useQuery<Contact[]>({
    queryKey: ["/api/contacts/search"],
    queryFn: async () => {
      if (!searchQuery.trim()) return [];
      const res = await apiRequest("GET", `/api/contacts/search?q=${encodeURIComponent(searchQuery)}`);
      return res.json();
    },
    enabled: searchQuery.trim().length > 0,
  });

  // Create contact mutation
  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/contacts", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
      setIsAddModalOpen(false);
      toast({
        title: "Success",
        description: "Contact added successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add contact. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Update contact mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const res = await apiRequest("PUT", `/api/contacts/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
      setIsEditModalOpen(false);
      setSelectedContact(null);
      toast({
        title: "Success",
        description: "Contact updated successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update contact. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Delete contact mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/contacts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
      setIsDeleteModalOpen(false);
      setSelectedContact(null);
      toast({
        title: "Success",
        description: "Contact deleted successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete contact. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleEditContact = (contact: Contact) => {
    setSelectedContact(contact);
    setIsEditModalOpen(true);
  };

  const handleDeleteContact = (contact: Contact) => {
    setSelectedContact(contact);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedContact) {
      deleteMutation.mutate(selectedContact.id);
    }
  };

  // Filter contacts based on search and category
  const displayedContacts = (() => {
    let contactsToShow = searchQuery.trim() ? searchResults : contacts;
    
    if (selectedCategory !== "all") {
      contactsToShow = contactsToShow.filter(contact => contact.category === selectedCategory);
    }
    
    return contactsToShow;
  })();

  // Count contacts by category
  const categoryCounts = {
    all: contacts.length,
    personal: contacts.filter(c => c.category === "personal").length,
    work: contacts.filter(c => c.category === "work").length,
    family: contacts.filter(c => c.category === "family").length,
    friend: contacts.filter(c => c.category === "friend").length,
    favorites: contacts.filter(c => c.isFavorite === "true").length,
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar 
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categoryCounts={categoryCounts}
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-card border-b border-border p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search contacts..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" title="Filter" data-testid="button-filter">
                  <Filter className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" title="Sort" data-testid="button-sort">
                  <SortAsc className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" title="View Options" data-testid="button-view">
                  <Grid3X3 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <Button 
              onClick={() => setIsAddModalOpen(true)}
              data-testid="button-add-contact"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Contact
            </Button>
          </div>
        </header>

        {/* Contacts Grid */}
        <div className="flex-1 overflow-auto p-6">
          {isLoading ? (
            <div className="text-center py-8">Loading contacts...</div>
          ) : displayedContacts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              {searchQuery ? "No contacts found matching your search." : "No contacts yet. Add your first contact!"}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayedContacts.map((contact) => (
                <ContactCard
                  key={contact.id}
                  contact={contact}
                  onEdit={handleEditContact}
                  onDelete={handleDeleteContact}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Add Contact Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Contact</DialogTitle>
          </DialogHeader>
          <ContactForm
            onSubmit={(data) => createMutation.mutate(data)}
            onCancel={() => setIsAddModalOpen(false)}
            isLoading={createMutation.isPending}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Contact Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Contact</DialogTitle>
          </DialogHeader>
          <ContactForm
            initialData={selectedContact}
            onSubmit={(data) => updateMutation.mutate({ id: selectedContact!.id, data })}
            onCancel={() => {
              setIsEditModalOpen(false);
              setSelectedContact(null);
            }}
            isLoading={updateMutation.isPending}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmation
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedContact(null);
        }}
        onConfirm={handleConfirmDelete}
        contactName={selectedContact?.name || ""}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}
