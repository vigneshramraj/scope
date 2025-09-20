import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";


const Hero = () => {
    return (
        <section className="relative bg-primary-foreground py-20 lg:py-32 overflow-hidden">
            <div className="container mx-auto px-4 text-center">
                <div className="max-w-4xl mx-auto">
                    {/* Main Heading */}
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold  text-foreground mb-6 leading-tight">
                        All your business on{" "}
                        <span className="relative">
                            <span className="bg-brand-teal text-white px-4 py-1 rounded-lg transform -rotate-1 inline-block">
                                one platform.
                            </span>
                        </span>
                    </h1>

                    {/* Subheading */}
                    <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-medium">
                        Simple, efficient, yet affordable!
                    </p>

                    {/* Pricing Highlight with handwritten style */}
                    <div className="relative mb-12">
                        <div className="inline-flex items-center space-x-4">


                            <div className="handwritten text-2xl md:text-3xl text-primary font-bold transform rotate-2">
                                ₹ 50,000 / month
                                <br />
                                <span className="text-lg">for ALL apps</span>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                        <Button
                            variant="outline"
                            size="lg"
                            className="group bg-brand-teal text-white"
                        >
                            Start now - It's free
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Button>

                        <Button
                            variant="outline"
                            size="lg"
                            className="group text-foreground"
                        >
                            <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            Meet an advisor
                        </Button>
                    </div>

                    {/* Trust indicators */}
                    <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-brand-green rounded-full"></div>
                            <span>Free 15-day trial</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-brand-teal rounded-full"></div>
                            <span>No credit card required</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-brand-blue rounded-full"></div>
                            <span>Cancel anytime</span>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default Hero;