import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type Contact, insertContactSchema } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera, User } from "lucide-react";

interface ContactFormProps {
  initialData?: Contact | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function ContactForm({ initialData, onSubmit, onCancel, isLoading }: ContactFormProps) {
  const [profilePreview, setProfilePreview] = useState<string | null>(initialData?.profilePicture || null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: initialData?.name || "",
      email: initialData?.email || "",
      phone: initialData?.phone || "",
      address: initialData?.address || "",
      category: initialData?.category || "personal",
      isFavorite: initialData?.isFavorite || "false",
      profilePicture: initialData?.profilePicture || "",
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setProfilePreview(result);
        setValue("profilePicture", result);
      };
      reader.readAsDataURL(file);
    }
  };

  const category = watch("category");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" data-testid="form-contact">
      {/* Profile Picture Upload */}
      <div className="text-center">
        <div className="inline-block relative">
          {profilePreview ? (
            <img 
              src={profilePreview} 
              alt="Profile preview"
              className="w-20 h-20 rounded-full object-cover mx-auto mb-2 border-2 border-border"
              data-testid="img-profile-preview"
            />
          ) : (
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-2 border-2 border-border">
              <User className="h-8 w-8 text-muted-foreground" />
            </div>
          )}
          <input 
            type="file" 
            id="profilePicture" 
            accept="image/*" 
            className="hidden"
            onChange={handleFileChange}
            data-testid="input-profile-picture"
          />
          <label 
            htmlFor="profilePicture" 
            className="absolute bottom-0 right-0 bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary/90"
            data-testid="button-upload-picture"
          >
            <Camera className="h-3 w-3" />
          </label>
        </div>
        <p className="text-sm text-muted-foreground">Upload profile picture</p>
      </div>
      
      {/* Name Field */}
      <div>
        <Label htmlFor="name">Full Name *</Label>
        <Input 
          id="name"
          {...register("name")}
          placeholder="Enter full name"
          data-testid="input-name"
        />
        {errors.name && (
          <p className="text-destructive text-sm mt-1" data-testid="error-name">
            {errors.name.message}
          </p>
        )}
      </div>
      
      {/* Email Field */}
      <div>
        <Label htmlFor="email">Email Address *</Label>
        <Input 
          id="email"
          type="email"
          {...register("email")}
          placeholder="Enter email address"
          data-testid="input-email"
        />
        {errors.email && (
          <p className="text-destructive text-sm mt-1" data-testid="error-email">
            {errors.email.message}
          </p>
        )}
      </div>
      
      {/* Phone Field */}
      <div>
        <Label htmlFor="phone">Phone Number *</Label>
        <Input 
          id="phone"
          type="tel"
          {...register("phone")}
          placeholder="Enter phone number"
          data-testid="input-phone"
        />
        {errors.phone && (
          <p className="text-destructive text-sm mt-1" data-testid="error-phone">
            {errors.phone.message}
          </p>
        )}
      </div>
      
      {/* Address Field */}
      <div>
        <Label htmlFor="address">Address</Label>
        <Textarea 
          id="address"
          {...register("address")}
          placeholder="Enter address"
          rows={3}
          className="resize-none"
          data-testid="input-address"
        />
      </div>
      
      {/* Category */}
      <div>
        <Label htmlFor="category">Category</Label>
        <Select value={category} onValueChange={(value) => setValue("category", value as any)}>
          <SelectTrigger data-testid="select-category">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="personal">Personal</SelectItem>
            <SelectItem value="work">Work</SelectItem>
            <SelectItem value="family">Family</SelectItem>
            <SelectItem value="friend">Friend</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <Button 
          type="button" 
          variant="outline"
          onClick={onCancel}
          className="flex-1"
          disabled={isLoading}
          data-testid="button-cancel"
        >
          Cancel
        </Button>
        <Button 
          type="submit" 
          className="flex-1"
          disabled={isLoading}
          data-testid="button-submit"
        >
          {isLoading ? "Saving..." : initialData ? "Save Changes" : "Add Contact"}
        </Button>
      </div>
    </form>
  );
}
