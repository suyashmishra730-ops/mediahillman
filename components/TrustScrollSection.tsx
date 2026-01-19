import React from 'react';

// All images from public folder organized into 4 columns
const column1Images = [
    '/0000.png',
    '/WhatsApp_Image_2025-05-05_at_10.04.50_AM.jpg',
    '/1313.png',
    '/WhatsApp_Image_2025-07-09_at_4.21.36_PM.jpg',
];

const column2Images = [
    '/0909.png',
    '/WhatsApp_Image_2025-05-05_at_10.04.50_AM_(1).jpg',
    '/5678.png',
    '/WhatsApp_Image_2025-07-09_at_4.21.37_PM_(1).jpg',
];

const column3Images = [
    '/12344.png',
    '/WhatsApp_Image_2025-05-05_at_11.37.34_AM.jpg',
    '/11122222.png',
    '/WhatsApp_Image_2025-05-05_at_11.37.35_AM.jpg',
];

const column4Images = [
    '/1212.png',
    '/WhatsApp_Image_2025-05-05_at_10.04.51_AM.jpg',
    '/WhatsApp Image 2025-08-22 at 12.11.43 PM (2)_LI (1).jpg',
    '/WhatsApp_Image_2025-07-09_at_4.21.56_PM.jpg',
    '/WhatsApp Image 2025-08-22 at 12.11.43 PM (2)_LI.jpg',
    '/WhatsApp Image 2025-08-22 at 12.11.43 PM (3)_LI.jpg',
];

const ScrollColumn: React.FC<{
    images: string[];
    direction: 'up' | 'down';
    speed?: number;
}> = ({ images, direction, speed = 30 }) => {
    // Double the images for seamless loop
    const duplicatedImages = [...images, ...images];

    return (
        <div className="relative h-[800px] overflow-hidden">
            <div
                className={`flex flex-col gap-4 ${direction === 'up' ? 'animate-scroll-up' : 'animate-scroll-down'}`}
                style={{
                    animationDuration: `${speed}s`,
                }}
            >
                {duplicatedImages.map((src, index) => (
                    <div
                        key={index}
                        className="relative w-full rounded-2xl overflow-hidden group shrink-0"
                    >
                        <img
                            src={src}
                            alt={`Trust image ${index + 1}`}
                            className="w-full h-auto object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                        />
                        {/* Subtle overlay on hover */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                    </div>
                ))}
            </div>
        </div>
    );
};

const TrustScrollSection: React.FC = () => {
    return (
        <section className="relative w-full py-24 md:py-32 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-brand-green/5 blur-[150px] rounded-full pointer-events-none" />

            {/* Header */}
            <div className="container mx-auto px-4 md:px-8 text-center mb-16 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
                    <span className="text-[10px] font-mono text-gray-400 tracking-widest uppercase">Our Partners</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-4">
                    They <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-400">Trust</span> The Process
                </h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                    Real results from real creators who believed in the journey
                </p>
            </div>

            {/* Scrolling Columns */}
            <div className="relative">
                {/* Gradient Overlays for fade effect with blur */}
                <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-brand-dark via-brand-dark/70 to-transparent z-20 pointer-events-none blur-sm" />
                <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-transparent z-20 pointer-events-none blur-sm" />
                <div className="absolute top-0 bottom-0 left-0 w-40 md:w-56 lg:w-72 bg-gradient-to-r from-brand-dark via-brand-dark/50 to-transparent z-20 pointer-events-none blur-sm" />
                <div className="absolute top-0 bottom-0 right-0 w-40 md:w-56 lg:w-72 bg-gradient-to-l from-brand-dark via-brand-dark/50 to-transparent z-20 pointer-events-none blur-sm" />

                {/* Columns Grid */}
                <div className="container mx-auto px-8 md:px-16 lg:px-24">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        {/* Column 1 */}
                        <ScrollColumn images={column1Images} direction="up" speed={35} />

                        {/* Column 2 */}
                        <ScrollColumn images={column2Images} direction="up" speed={40} />

                        {/* Column 3 (hidden on mobile) */}
                        <div className="hidden md:block">
                            <ScrollColumn images={column3Images} direction="up" speed={32} />
                        </div>

                        {/* Column 4 (hidden on mobile) */}
                        <div className="hidden md:block">
                            <ScrollColumn images={column4Images} direction="up" speed={38} />
                        </div>
                    </div>
                </div>
            </div>

            {/* CSS Animations */}
            <style>{`
        @keyframes scroll-up {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }
        
        @keyframes scroll-down {
          0% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0);
          }
        }
        
        .animate-scroll-up {
          animation: scroll-up linear infinite;
        }
        
        .animate-scroll-down {
          animation: scroll-down linear infinite;
        }
      `}</style>
        </section>
    );
};

export default TrustScrollSection;
