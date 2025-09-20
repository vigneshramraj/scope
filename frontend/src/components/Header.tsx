import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // const navItems = [
    //     { name: "Apps", href: "#apps" },
    //     { name: "Industries", href: "#industries" },
    //     { name: "Community", href: "#community" },
    //     { name: "Pricing", href: "#pricing" },
    //     { name: "Help", href: "#help" },
    // ];

    return (
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        {/* Logo */}
                        <div className="flex-shrink-0">
                            <img
                                src="/assets/SmartSuit.png"
                                alt="Smart Suit Logo"
                                className="h-10 w-auto"
                            />
                        </div>
                        {/* <h1 className="text-2xl font-bold text-primary">Smart Suit</h1> */}
                    </div>

                    {/* Desktop Navigation */}
                    {/* <nav className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className="text-foreground hover:text-primary transition-smooth font-medium"
                            >
                                {item.name}
                            </a>
                        ))}
                    </nav> */}

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center space-x-3">
                        <Button size="sm"  >
                            <span className="font-bold">Sign up</span>
                        </Button>
                        <Button size="sm">
                            <span className="font-bold">Get Started</span>
                        </Button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </Button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-border">
                        <div className="space-y-2">
                            {/* {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="block px-3 py-2 text-foreground hover:text-primary hover:bg-accent rounded-md transition-smooth"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </a>
                            ))} */}
                            <div className="pt-4 space-y-2">
                                <Button className="w-full">
                                    Sign up
                                </Button>
                                <Button className="w-full">
                                    Get Started
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;