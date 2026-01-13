"use client";

import { useState, useEffect } from "react";
import { UploadDropzone } from "@/lib/uploadthing";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Trash2, Plus, ArrowLeft, Save, Car, DollarSign, Calendar, Fuel, Gauge } from "lucide-react";

// Tipler
interface PriceTier {
  minDays: number;
  maxDays: number;
  price: number;
}

interface CarType {
  id: string;
  name: string;
  brand: string;
  image: string;
  year: number;
  fuel: string;
  transmission: string;
  priceTiers: PriceTier[];
}

export default function AdminPage() {
  // Görüntü rejimi: 'list' = Cədvəl, 'create' = Yeni Əlavə Etmə Formu
  const [view, setView] = useState<'list' | 'create'>('list');
  
  const [cars, setCars] = useState<CarType[]>([]);
  const [loading, setLoading] = useState(false);
  
  // Form Datanı
  const [imageUrl, setImageUrl] = useState("");
  const [priceTiers, setPriceTiers] = useState<PriceTier[]>([
    { minDays: 1, maxDays: 3, price: 0 },
    { minDays: 4, maxDays: 15, price: 0 },
  ]);

  // Məlumatları gətir
  const fetchCars = async () => {
    const res = await fetch("/api/cars");
    const data = await res.json();
    setCars(data);
  };

  useEffect(() => { fetchCars(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Silmək istədiyinizə əminsiniz?")) return;
    await fetch(`/api/cars/${id}`, { method: "DELETE" });
    fetchCars();
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!imageUrl) return alert("Şəkil mütləqdir!");
    
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    const carData = {
      name: formData.get("name"),
      brand: formData.get("brand"),
      year: parseInt(formData.get("year") as string),
      transmission: formData.get("transmission"),
      fuel: formData.get("fuel"),
      image: imageUrl,
      priceTiers: priceTiers,
    };

    const res = await fetch("/api/cars", {
      method: "POST",
      body: JSON.stringify(carData),
    });

    if (res.ok) {
      alert("Avtomobil uğurla yaradıldı!");
      setImageUrl("");
      setPriceTiers([{ minDays: 1, maxDays: 3, price: 0 }]);
      fetchCars();
      setView('list'); // Listə geri dön
    }
    setLoading(false);
  }

  // Qiymət Cədvəli Əməliyyatları
  const addTier = () => setPriceTiers([...priceTiers, { minDays: 0, maxDays: 0, price: 0 }]);
  const removeTier = (index: number) => setPriceTiers(priceTiers.filter((_, i) => i !== index));
  const updateTier = (index: number, field: keyof PriceTier, value: number) => {
    const newTiers = [...priceTiers];
    newTiers[index][field] = value;
    setPriceTiers(newTiers);
  };

  // ----------------------------------------------------------------------
  // GÖRÜNÜŞ 1: SİYAHI (LIST VIEW)
  // ----------------------------------------------------------------------
  if (view === 'list') {
    return (
      <div className="p-8 max-w-[1600px] mx-auto space-y-6">
        <div className="flex justify-between items-center bg-white dark:bg-zinc-900 p-6 rounded-3xl border shadow-sm">
          <div>
            <h1 className="text-3xl font-black text-zinc-900 dark:text-white">Avtopark</h1>
            <p className="text-zinc-500">Sistemdə ümumi {cars.length} avtomobil var</p>
          </div>
          <Button onClick={() => setView('create')} className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-600/20 transition-all hover:scale-105">
            <Plus className="mr-2 h-5 w-5" /> Yeni Maşın Əlavə Et
          </Button>
        </div>

        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm">
          <Table>
            <TableHeader className="bg-zinc-50 dark:bg-zinc-800/50 h-14">
              <TableRow>
                <TableHead className="w-[150px] pl-8">Şəkil</TableHead>
                <TableHead>Marka & Model</TableHead>
                <TableHead>Xüsusiyyətlər</TableHead>
                <TableHead>Qiymət (Başlanğıc)</TableHead>
                <TableHead className="text-right pr-8">Əməliyyat</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cars.map((car) => (
                <TableRow key={car.id} className="h-24 hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                  <TableCell className="pl-8">
                    <img src={car.image} className="w-24 h-16 object-cover rounded-lg border" alt="Car" />
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-bold text-lg">{car.brand} {car.name}</span>
                      <span className="text-zinc-500">{car.year}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Badge variant="outline" className="py-1 px-3">{car.transmission}</Badge>
                      <Badge variant="outline" className="py-1 px-3">{car.fuel}</Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-bold text-blue-600 text-lg">
                      {car.priceTiers.length > 0 ? car.priceTiers[0].price : 0} ₼
                    </span>
                    <span className="text-xs text-zinc-400"> / gün</span>
                  </TableCell>
                  <TableCell className="text-right pr-8">
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(car.id)} className="text-zinc-400 hover:text-red-600 hover:bg-red-50">
                      <Trash2 size={20} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {cars.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-48 text-center text-zinc-500">Heç bir məlumat tapılmadı.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------------------------
  // GÖRÜNÜŞ 2: YENİ YARATMA (FULL SCREEN FORM)
  // ----------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-6 md:p-10">
      <div className="max-w-[1400px] mx-auto space-y-8">
        
        {/* Header - Geri Dön */}
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={() => setView('list')} className="rounded-full h-12 w-12 p-0 border-zinc-300">
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-3xl font-black text-zinc-900 dark:text-white">Yeni Avtomobil Qeydiyyatı</h1>
            <p className="text-zinc-500">Bütün xanaları doldurun və qiymət cədvəlini təyin edin.</p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* SOL TƏRƏF: Texniki Məlumatlar & Şəkil (7 Sütun) */}
          <div className="xl:col-span-7 space-y-6">
            <Card className="p-8 rounded-3xl border-none shadow-lg shadow-zinc-200/50 dark:shadow-none space-y-8">
              <div className="flex items-center gap-3 border-b pb-4">
                <Car className="text-blue-600" size={24} />
                <h2 className="text-xl font-bold">Avtomobil Məlumatları</h2>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-500 uppercase">Marka</label>
                  <Input name="brand" placeholder="Məs: Toyota" required className="h-14 text-lg bg-zinc-50 border-zinc-200 focus:ring-blue-500" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-500 uppercase">Model</label>
                  <Input name="name" placeholder="Məs: Camry" required className="h-14 text-lg bg-zinc-50 border-zinc-200 focus:ring-blue-500" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-500 uppercase flex items-center gap-2"><Calendar size={14}/> İl</label>
                  <Input name="year" type="number" placeholder="2024" required className="h-14 text-lg bg-zinc-50 border-zinc-200" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-500 uppercase flex items-center gap-2"><Fuel size={14}/> Yanacaq</label>
                  <select name="fuel" className="w-full h-14 px-4 rounded-md border border-zinc-200 bg-zinc-50 text-lg outline-none focus:ring-2 ring-blue-500">
                    <option value="Benzin">Benzin</option>
                    <option value="Dizel">Dizel</option>
                    <option value="Hibrid">Hibrid</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-500 uppercase flex items-center gap-2"><Gauge size={14}/> Vites</label>
                  <select name="transmission" className="w-full h-14 px-4 rounded-md border border-zinc-200 bg-zinc-50 text-lg outline-none focus:ring-2 ring-blue-500">
                    <option value="Avtomat">Avtomat</option>
                    <option value="Mexanika">Mexanika</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2 pt-4">
                <label className="text-sm font-bold text-zinc-500 uppercase">Avtomobilin Şəkli</label>
                <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl bg-zinc-50 dark:bg-black/20 min-h-[250px] flex items-center justify-center overflow-hidden">
                  {imageUrl ? (
                    <div className="relative group w-full h-full">
                      <img src={imageUrl} className="w-full h-[300px] object-cover" />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button type="button" variant="destructive" onClick={() => setImageUrl("")}>Şəkli Sil</Button>
                      </div>
                    </div>
                  ) : (
                    <UploadDropzone endpoint="carImageUploader" onClientUploadComplete={(res) => setImageUrl(res[0].url)} />
                  )}
                </div>
              </div>
            </Card>
          </div>

          {/* SAĞ TƏRƏF: Qiymət Strategiyası (5 Sütun) */}
          <div className="xl:col-span-5 space-y-6">
            <Card className="p-8 rounded-3xl border-none shadow-lg shadow-zinc-200/50 dark:shadow-none bg-blue-600 text-white space-y-6 h-full flex flex-col">
              <div className="flex justify-between items-center border-b border-blue-400/30 pb-4">
                <div className="flex items-center gap-3">
                  <DollarSign className="text-blue-200" size={24} />
                  <h2 className="text-xl font-bold">Qiymət Cədvəli</h2>
                </div>
                <Button type="button" onClick={addTier} className="bg-white text-blue-600 hover:bg-blue-50 font-bold">
                  <Plus size={16} className="mr-1"/> Yeni Sətir
                </Button>
              </div>

              {/* Qiymət Header */}
              <div className="grid grid-cols-12 gap-2 text-blue-200 text-xs font-bold uppercase tracking-wider px-2">
                <div className="col-span-3 text-center">Başlanğıc</div>
                <div className="col-span-3 text-center">Bitiş</div>
                <div className="col-span-5 text-center">Qiymət (Günlük)</div>
                <div className="col-span-1"></div>
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto max-h-[500px] pr-2 custom-scrollbar">
                {priceTiers.map((tier, index) => (
                  <div key={index} className="grid grid-cols-12 gap-2 items-center bg-blue-700/50 p-2 rounded-xl border border-blue-500/30">
                    
                    {/* Min Gün */}
                    <div className="col-span-3 flex items-center gap-1">
                      <Input 
                        type="number" 
                        value={tier.minDays} 
                        onChange={(e) => updateTier(index, 'minDays', +e.target.value)} 
                        className="h-12 text-center text-lg font-bold bg-white text-blue-900 border-none rounded-lg"
                      />
                      <span className="text-xs text-blue-200">gün</span>
                    </div>

                    <div className="col-span-3 flex items-center gap-1">
                      <Input 
                        type="number" 
                        value={tier.maxDays} 
                        onChange={(e) => updateTier(index, 'maxDays', +e.target.value)} 
                        className="h-12 text-center text-lg font-bold bg-white text-blue-900 border-none rounded-lg"
                      />
                      <span className="text-xs text-blue-200">gün</span>
                    </div>

                    {/* Qiymət */}
                    <div className="col-span-5 relative">
                      <Input 
                        type="number" 
                        value={tier.price} 
                        onChange={(e) => updateTier(index, 'price', +e.target.value)} 
                        className="h-12 pl-8 text-lg font-bold bg-green-400 text-green-950 border-none rounded-lg"
                      />
                      <span className="absolute left-3 top-3 text-green-800 font-bold">₼</span>
                    </div>

                    <div className="col-span-1 flex justify-center">
                       {priceTiers.length > 1 && (
                         <button type="button" onClick={() => removeTier(index)} className="text-blue-300 hover:text-white transition-colors">
                           <Trash2 size={20} />
                         </button>
                       )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-6 border-t border-blue-400/30">
                 <Button disabled={loading} className="w-full h-16 bg-white text-blue-600 hover:bg-blue-50 rounded-2xl font-black text-xl shadow-xl">
                   {loading ? "Gözləyin..." : "YADDA SAXLA"} <Save className="ml-2"/>
                 </Button>
              </div>
            </Card>
          </div>
        </form>
      </div>
    </div>
  );
}