import React from "react";
import { Sparkles, Camera } from "lucide-react";

export default function PetUGCWall() {
  const ugcPosts = [
    {
      id: "ugc-1",
      petName: "Miso (@frenchie_miso)",
      breed: "French Bulldog • Size M-Wide",
      img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80",
      quote: "Finally a vest that closes around his barrel chest without choking!"
    },
    {
      id: "ugc-2",
      petName: "Kiko (@kiko_whippet)",
      breed: "Whippet • Size L-Slim",
      img: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80",
      quote: "The biothane harness makes Sunday walks look like an editorial shoot."
    },
    {
      id: "ugc-3",
      petName: "Bao (@bao_the_cat)",
      breed: "British Shorthair • Size S",
      img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
      quote: "The bouclé cloud bed is officially his permanent throne."
    },
    {
      id: "ugc-4",
      petName: "Waffles (@waffles_corgi)",
      breed: "Pembroke Corgi • Size M",
      img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80",
      quote: "Zero underbelly drag on wet grass. 10/10 design."
    }
  ];

  return (
    <section className="bg-canvas-surface border-t border-line-hairline py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-canvas-base border border-line-hairline px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest text-accent-primary mb-3 shadow-warm-sm">
            <Camera className="w-3.5 h-3.5" />
            <span>#PAWHAUSPets Club</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-ink-primary">
            Styled by the Global Companion Community
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Tag @pawhaus on social media with your pet breed and size for a chance to be featured in Drop 02.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ugcPosts.map((post) => (
            <div
              key={post.id}
              className="bg-canvas-base border border-line-hairline rounded-3xl overflow-hidden shadow-warm-sm group"
            >
              <div className="relative aspect-square overflow-hidden bg-canvas-card">
                <img
                  src={post.img}
                  alt={post.petName}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute bottom-2 left-2 right-2 bg-canvas-base/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-mono text-ink-primary font-bold">
                  {post.breed}
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-serif text-sm font-bold text-ink-primary">{post.petName}</h4>
                <p className="text-xs text-ink-muted italic mt-1">"{post.quote}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
