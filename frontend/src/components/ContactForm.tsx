import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast } from "sonner"
import { CheckCircle, Send } from "lucide-react";

const contactFormSchema = z.object({
    firstName: z.string().min(2, "First name must be at least 2 characters"),
    lastName: z.string().min(2, "Last name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    company: z.string().min(2, "Company name must be at least 2 characters"),
    phone: z.string().optional(),
    businessSize: z.string().min(1, "Please select your business size"),
    interest: z.string().min(1, "Please select your main interest"),
    message: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const ContactForm = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const form = useForm<ContactFormValues>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            company: "",
            phone: "",
            businessSize: "",
            interest: "",
            message: "",
        },
    });

    const onSubmit = (data: ContactFormValues) => {
        // Simulate form submission
        console.log("Form submitted:", data);
        toast.success("Thank you for your interest! We'll get back to you within 24 hours.");
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <section id="contact" className="py-20 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="max-w-md mx-auto">
                        <Card className="text-center shadow-soft border-0 gradient-card">
                            <CardContent className="pt-8 pb-8">
                                <div className="w-16 h-16 bg-brand-green rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CheckCircle className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-foreground mb-2">
                                    Thank You!
                                </h3>
                                <p className="text-muted-foreground mb-6">
                                    Your request has been submitted successfully. Our team will contact you within 24 hours.
                                </p>
                                <Button
                                    variant="link"
                                    onClick={() => setIsSubmitted(false)}
                                >
                                    Submit Another Request
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="contact" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Get Started Today
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Ready to transform your business? Fill out the form below and our experts will help you choose the perfect solution.
                    </p>
                </div>

                <div className="max-w-2xl mx-auto">
                    <Card className="shadow-soft border-0 gradient-card">
                        <CardHeader>
                            <CardTitle className="text-2xl text-center">Request a Demo</CardTitle>
                            <CardDescription className="text-center">
                                Tell us about your business and we'll show you how our platform can help you grow.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <FormField
                                            control={form.control}
                                            name="firstName"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>First Name</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="John" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="lastName"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Last Name</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="Doe" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <FormField
                                        control={form.control}
                                        name="email"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Email Address</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="john.doe@company.com" type="email" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <FormField
                                            control={form.control}
                                            name="company"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Company Name</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="Your Company Ltd." {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="phone"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Phone Number (Optional)</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="+1 (555) 123-4567" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <FormField
                                            control={form.control}
                                            name="businessSize"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Business Size</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Select business size" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="micro">Micro Business (1-5 employees)</SelectItem>
                                                            <SelectItem value="small">Small Business (6-50 employees)</SelectItem>
                                                            <SelectItem value="medium">Medium Business (51-250 employees)</SelectItem>
                                                            <SelectItem value="large">Large Enterprise (250+ employees)</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="interest"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Main Interest</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="What interests you most?" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="crm">CRM & Sales</SelectItem>
                                                            <SelectItem value="accounting">Accounting & Finance</SelectItem>
                                                            <SelectItem value="inventory">Inventory Management</SelectItem>
                                                            <SelectItem value="website">Website & E-commerce</SelectItem>
                                                            <SelectItem value="project">Project Management</SelectItem>
                                                            <SelectItem value="all">Complete Business Suite</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <FormField
                                        control={form.control}
                                        name="message"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Message (Optional)</FormLabel>
                                                <FormControl>
                                                    <Textarea
                                                        placeholder="Tell us more about your business needs..."
                                                        className="resize-none"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <Button
                                        type="submit"
                                        variant="link"
                                        size="lg"
                                        className="w-full group"
                                        disabled={form.formState.isSubmitting}
                                    >
                                        {form.formState.isSubmitting ? (
                                            "Submitting..."
                                        ) : (
                                            <>
                                                Request Demo
                                                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </Button>
                                </form>
                            </Form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;