"use client";

import { useRef, useState, useMemo, lazy, Suspense } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  Cpu,
  MemoryStick,
  HardDrive,
  Monitor,
  Zap,
  BatteryFull,
  ShoppingCart,
  Search,
  Eye,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ParticleButton as Button } from "@/components/ui/particle-button";
import { Separator } from "@/components/ui/separator";
import { RevealText } from "@/components/vendor/reveal-text";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// ─── Lazy-load 3D Viewer ──────────────────────────────────────────────────

const Product3DViewer = lazy(() => import("./product3D-viewer"));

// ─── Data ────────────────────────────────────────────────────────────────────

const laptops = [
  {
    id: 1,
    name: "ASUS ZenBook Pro 16X",
    brand: "ASUS",
    price: 189999,
    originalPrice: 210000,
    discount: 10,
    image:
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?q=80&w=800&auto=format&fit=crop",
    specs: [
      { icon: Cpu, label: "CPU", value: "Intel Core i9-13900H" },
      { icon: MemoryStick, label: "RAM", value: "32GB DDR5" },
      { icon: HardDrive, label: "Storage", value: "1TB NVMe SSD" },
      { icon: Monitor, label: "Display", value: '16" 4K OLED 120Hz' },
      { icon: Zap, label: "GPU", value: "RTX 4070 8GB" },
      { icon: BatteryFull, label: "Battery", value: "96Wh / 12hrs" },
    ],
  },
  {
    id: 2,
    name: "MacBook Pro 14 M3 Pro",
    brand: "Apple",
    price: 245000,
    originalPrice: 270000,
    discount: 9,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop",
    specs: [
      { icon: Cpu, label: "CPU", value: "Apple M3 Pro 12-core" },
      { icon: MemoryStick, label: "RAM", value: "18GB Unified" },
      { icon: HardDrive, label: "Storage", value: "512GB SSD" },
      { icon: Monitor, label: "Display", value: '14.2" Liquid Retina XDR' },
      { icon: Zap, label: "GPU", value: "18-core GPU" },
      { icon: BatteryFull, label: "Battery", value: "70Wh / 17hrs" },
    ],
  },
  {
    id: 3,
    name: "Lenovo ThinkPad X1 Carbon",
    brand: "Lenovo",
    price: 165000,
    originalPrice: 185000,
    discount: 11,
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=800&auto=format&fit=crop",
    specs: [
      { icon: Cpu, label: "CPU", value: "Intel Core i7-1365U" },
      { icon: MemoryStick, label: "RAM", value: "16GB LPDDR5" },
      { icon: HardDrive, label: "Storage", value: "512GB NVMe SSD" },
      { icon: Monitor, label: "Display", value: '14" 2.8K OLED' },
      { icon: Zap, label: "GPU", value: "Intel Iris Xe" },
      { icon: BatteryFull, label: "Battery", value: "57Wh / 15hrs" },
    ],
  },
  {
    id: 4,
    name: "Dell XPS 15",
    brand: "Dell",
    price: 198000,
    originalPrice: 220000,
    discount: 10,
    image:
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?q=80&w=800&auto=format&fit=crop",
    specs: [
      { icon: Cpu, label: "CPU", value: "Intel Core i7-13700H" },
      { icon: MemoryStick, label: "RAM", value: "32GB DDR5" },
      { icon: HardDrive, label: "Storage", value: "1TB NVMe SSD" },
      { icon: Monitor, label: "Display", value: '15.6" 3.5K OLED' },
      { icon: Zap, label: "GPU", value: "RTX 4060 8GB" },
      { icon: BatteryFull, label: "Battery", value: "86Wh / 13hrs" },
    ],
  },
  {
    id: 5,
    name: "HP Spectre x360 14",
    brand: "HP",
    price: 142000,
    originalPrice: 160000,
    discount: 11,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop",
    specs: [
      { icon: Cpu, label: "CPU", value: "Intel Core Ultra 7 155H" },
      { icon: MemoryStick, label: "RAM", value: "16GB LPDDR5x" },
      { icon: HardDrive, label: "Storage", value: "1TB NVMe SSD" },
      { icon: Monitor, label: "Display", value: '14" 2.8K OLED Touch' },
      { icon: Zap, label: "GPU", value: "Intel Arc Graphics" },
      { icon: BatteryFull, label: "Battery", value: "68Wh / 14hrs" },
    ],
  },
  {
    id: 6,
    name: "Acer Predator Helios 16",
    brand: "Acer",
    price: 215000,
    originalPrice: 240000,
    discount: 10,
    image:
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800&auto=format&fit=crop",
    specs: [
      { icon: Cpu, label: "CPU", value: "Intel Core i9-13900HX" },
      { icon: MemoryStick, label: "RAM", value: "32GB DDR5" },
      { icon: HardDrive, label: "Storage", value: "2TB NVMe SSD" },
      { icon: Monitor, label: "Display", value: '16" WQXGA 240Hz' },
      { icon: Zap, label: "GPU", value: "RTX 4080 12GB" },
      { icon: BatteryFull, label: "Battery", value: "90Wh / 8hrs" },
    ],
  },
  // ─── Additional Products ────────────────────────────────────────────────
  {
    id: 7,
    name: "Razer Blade 16",
    brand: "Razer",
    price: 289000,
    originalPrice: 320000,
    discount: 10,
    image:
      "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?q=80&w=800&auto=format&fit=crop",
    specs: [
      { icon: Cpu, label: "CPU", value: "Intel Core i9-13950HX" },
      { icon: MemoryStick, label: "RAM", value: "32GB DDR5" },
      { icon: HardDrive, label: "Storage", value: "1TB NVMe SSD" },
      { icon: Monitor, label: "Display", value: '16" 240Hz OLED' },
      { icon: Zap, label: "GPU", value: "RTX 4090 16GB" },
      { icon: BatteryFull, label: "Battery", value: "95Wh / 6hrs" },
    ],
  },
  {
    id: 8,
    name: "Microsoft Surface Laptop Studio 2",
    brand: "Microsoft",
    price: 225000,
    originalPrice: 250000,
    discount: 10,
    image:
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=800&auto=format&fit=crop",
    specs: [
      { icon: Cpu, label: "CPU", value: "Intel Core i7-13800H" },
      { icon: MemoryStick, label: "RAM", value: "32GB LPDDR5" },
      { icon: HardDrive, label: "Storage", value: "1TB SSD" },
      { icon: Monitor, label: "Display", value: '14.4" 120Hz Touch' },
      { icon: Zap, label: "GPU", value: "RTX 4060 8GB" },
      { icon: BatteryFull, label: "Battery", value: "58Wh / 10hrs" },
    ],
  },
  {
    id: 9,
    name: "Samsung Galaxy Book 3 Ultra",
    brand: "Samsung",
    price: 199000,
    originalPrice: 220000,
    discount: 9,
    image:
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800&auto=format&fit=crop",
    specs: [
      { icon: Cpu, label: "CPU", value: "Intel Core i9-13900H" },
      { icon: MemoryStick, label: "RAM", value: "32GB LPDDR5" },
      { icon: HardDrive, label: "Storage", value: "1TB NVMe SSD" },
      { icon: Monitor, label: "Display", value: '16" AMOLED 120Hz' },
      { icon: Zap, label: "GPU", value: "RTX 4070 8GB" },
      { icon: BatteryFull, label: "Battery", value: "76Wh / 12hrs" },
    ],
  },
];

// ─── Helper ──────────────────────────────────────────────────────────────────

function formatETB(amount: number) {
  return `ETB ${amount.toLocaleString()}`;
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function LaptopProductSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter laptops based on search query (case-insensitive)
  const filteredLaptops = useMemo(() => {
    if (!searchQuery.trim()) return laptops;
    const query = searchQuery.toLowerCase().trim();
    return laptops.filter((laptop) => {
      const matchesName = laptop.name.toLowerCase().includes(query);
      const matchesBrand = laptop.brand.toLowerCase().includes(query);
      const matchesSpecs = laptop.specs.some((spec) =>
        spec.value.toLowerCase().includes(query),
      );
      return matchesName || matchesBrand || matchesSpecs;
    });
  }, [searchQuery]);

  const handleBuyNow = () => {
    window.location.href = "tel:+251902991919";
  };

  const handleOpen3DView = (productId: number) => {
    setSelectedProductId(productId);
    setIsModalOpen(true);
  };

  return (
    <section className="w-full py-16 md:py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center flex flex-col items-center justify-center mb-12"
        >
          <RevealText
            type="chars"
            className="text-4xl md:text-6xl font-bold tracking-tight text-foreground"
          >
            Premium Laptops
          </RevealText>
          <p className="mt-2 text-muted-foreground text-base">
            Top picks for work, creativity, and gaming.
          </p>
        </motion.div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by name, brand, or specs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
        </div>

        {/* Product Grid with 3D Perspective Context */}
        {filteredLaptops.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              No laptops found matching your search.
            </p>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            style={{ perspective: "1500px" }}
          >
            {filteredLaptops.map((laptop, index) => (
              <motion.div
                key={laptop.id}
                initial={{
                  opacity: 0,
                  y: 80,
                  rotateY: index % 2 === 0 ? -25 : 25,
                  z: -200,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  rotateY: 0,
                  z: 0,
                }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.8,
                  ease: [0.21, 0.47, 0.32, 0.98],
                  delay: index * 0.1,
                }}
                className="h-full"
                style={{ transformStyle: "preserve-3d" }}
              >
                <Card className="overflow-hidden h-full flex flex-col border-border/50 shadow-sm hover:shadow-xl transition-shadow duration-300 bg-card">
                  {/* Image */}
                  <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                    <motion.img
                      src={laptop.image}
                      alt={laptop.name}
                      className="w-full h-full object-cover"
                      style={{ transform: "translateZ(40px)" }}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                    />
                    {laptop.discount > 0 && (
                      <Badge
                        variant="destructive"
                        className="absolute top-3 left-3 shadow-lg"
                        style={{ transform: "translateZ(60px)" }}
                      >
                        -{laptop.discount}%
                      </Badge>
                    )}
                  </div>

                  <CardContent
                    className="flex flex-col flex-1 p-5 gap-4"
                    style={{ transform: "translateZ(20px)" }}
                  >
                    {/* Title */}
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        {laptop.brand}
                      </p>
                      <h3 className="text-lg font-semibold text-foreground mt-0.5 leading-snug">
                        {laptop.name}
                      </h3>
                    </div>

                    {/* Specs */}
                    <div className="grid grid-cols-2 gap-2">
                      {laptop.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="flex items-center gap-2 text-xs"
                        >
                          <spec.icon className="w-3.5 h-3.5 text-primary shrink-0" />
                          <div className="min-w-0">
                            <span className="text-muted-foreground block leading-none">
                              {spec.label}
                            </span>
                            <span className="font-medium text-foreground truncate block">
                              {spec.value}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    {/* Price + CTAs */}
                    <div className="mt-auto flex items-end justify-between gap-3">
                      <div>
                        <p className="text-xl font-bold text-foreground">
                          {formatETB(laptop.price)}
                        </p>
                        {laptop.originalPrice > laptop.price && (
                          <p className="text-sm text-muted-foreground line-through">
                            {formatETB(laptop.originalPrice)}
                          </p>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="shadow-md"
                          onClick={handleBuyNow}
                        >
                          <ShoppingCart className="w-4 h-4 mr-1.5" />
                          Buy Now
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="shadow-sm"
                          onClick={() => handleOpen3DView(laptop.id)}
                        >
                          <Eye className="w-4 h-4 mr-1.5" />
                          3D View
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* ─── 3D Viewer Modal ────────────────────────────────────────────── */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl h-[80vh] flex flex-col p-0 overflow-hidden">
          <DialogHeader className="p-4 pb-0">
            <DialogTitle>3D Product View</DialogTitle>
            <DialogDescription>
              Rotate, zoom, and pan to explore the laptop.
            </DialogDescription>
          </DialogHeader>
          <div className="flex-1 min-h-[400px] relative">
            <Suspense
              fallback={
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  Loading 3D model...
                </div>
              }
            >
              {selectedProductId && (
                <Product3DViewer productId={selectedProductId} />
              )}
            </Suspense>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
