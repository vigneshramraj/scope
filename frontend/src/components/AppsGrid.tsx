import { Card } from "@/components/ui/card";
import {
    Calculator,
    BookOpen,
    FileSignature,
    Users,
    Palette,
    RefreshCw,
    ShoppingBag,
    Store,
    MessageCircle,
    FileText,
    CheckCircle,
    Clock,
    Zap,
    Layout,
    Heart,
    Globe,
    Share2,
    Send,
    PieChart,
} from "lucide-react";

// import { Arrow } from 'doodle-icons';

const AppsGrid = () => {
    const apps = [
        { name: "Accounting", icon: Calculator, color: "bg-brand-teal" },
        { name: "Knowledge", icon: BookOpen, color: "bg-brand-mint" },
        { name: "Sign", icon: FileSignature, color: "bg-brand-blue" },
        { name: "CRM", icon: Users, color: "bg-brand-green" },
        { name: "Studio", icon: Palette, color: "bg-brand-pink" },
        { name: "Subscriptions", icon: RefreshCw, color: "bg-brand-orange" },

        { name: "Rental", icon: ShoppingBag, color: "bg-brand-teal-dark" },
        { name: "Point of Sale", icon: Store, color: "bg-brand-orange" },
        { name: "Discuss", icon: MessageCircle, color: "bg-brand-blue" },
        { name: "Documents", icon: FileText, color: "bg-brand-mint" },
        { name: "Project", icon: CheckCircle, color: "bg-brand-green" },
        { name: "Timesheets", icon: Clock, color: "bg-brand-pink" },

        { name: "Field Service", icon: Zap, color: "bg-brand-teal" },
        { name: "Planning", icon: Layout, color: "bg-brand-orange" },
        { name: "Helpdesk", icon: Heart, color: "bg-brand-green" },
        { name: "Website", icon: Globe, color: "bg-brand-mint" },
        { name: "Social Marketing", icon: Share2, color: "bg-brand-pink" },
        { name: "Email Marketing", icon: Send, color: "bg-brand-blue" },

        { name: "Inventory", icon: PieChart, color: "bg-brand-teal-dark" },
        { name: "Manufacturing", icon: Calculator, color: "bg-brand-orange" },
        { name: "Purchase", icon: ShoppingBag, color: "bg-brand-green" },
        { name: "Sales", icon: Users, color: "bg-brand-mint" },
    ];
    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Integrated Business Applications
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Choose from our comprehensive suite of business applications, all designed to work seamlessly together.
                    </p>
                </div>

                <div className="grid  lg:grid-cols-6  max-w-5xl mx-auto">
                    {apps.map((app, index) => {
                        const IconComponent = app.icon;
                        return (
                            <Card
                                key={app.name}
                                className="group relative border-0 shadow-none bg-transparent hover:bg-transparent transition-all duration-300 cursor-pointer p-6"
                                style={{
                                    animationDelay: `${index * 50}ms`,
                                }}
                            >
                                <div className="text-center space-y-3">
                                    <div
                                        className={`w-12 h-12 ${app.color} rounded-lg flex items-center justify-center mx-auto transition-all duration-300 shadow group-hover:scale-110 group-hover:shadow-lg`}
                                    >

                                        <IconComponent className={`w-6 h-6 text-white`} />
                                    </div>
                                    <h3 className="font-bold text-sm text-gray-500">
                                        {app.name}
                                    </h3>
                                </div>
                                {/* Remove overlay */}
                            </Card>
                        );
                    })}
                </div>

                <div className="text-center mt-12">
                    <p className="text-muted-foreground mb-6">
                        And many more applications to cover all your business needs
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                        {["Manufacturing", "E-commerce", "HR", "Marketing", "Finance", "Operations"].map((category) => (
                            <span
                                key={category}
                                className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm"
                            >
                                {category}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AppsGrid;