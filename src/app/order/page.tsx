
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Image as ImageIcon, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";

const prices = {
  size: { "8x10": 25000, "11x14": 40000, "16x20": 60000, "20x30": 100000 },
  frame: { "no-frame": 0, "black-wood": 50000, "white-wood": 50000, "natural-oak": 65000 },
};

const orderSchema = z.object({
  image: z.any().refine((files) => files?.length > 0, "An image is required."),
  size: z.string().nonempty("Please select a size."),
  frame: z.string().nonempty("Please select a frame type."),
  address: z.string().min(10, "Please enter a complete shipping address."),
});

type OrderFormValues = z.infer<typeof orderSchema>;

export default function OrderPage() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [price, setPrice] = useState<number>(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      image: undefined,
      size: "",
      frame: "",
      address: "",
    },
  });

  const size = form.watch("size") as keyof typeof prices.size | "";
  const frame = form.watch("frame") as keyof typeof prices.frame | "";

  useEffect(() => {
    const calculatePrice = () => {
      const sizePrice = size ? prices.size[size] : 0;
      const framePrice = frame ? prices.frame[frame] : 0;
      setPrice(sizePrice + framePrice);
    };
    calculatePrice();
  },[size, frame]);


  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data: OrderFormValues) => {
    console.log(data);
    toast({
      title: "Order Placed!",
      description: "Your masterpiece is on its way. Thank you for your order.",
      variant: "default",
    });
    setIsDialogOpen(true);
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    form.reset();
    setImagePreview(null);
  }

  return (
    <>
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">Create Your Print</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Follow these simple steps to turn your digital photos into stunning physical art.
          </p>
        </div>

        <Card className="max-w-4xl mx-auto shadow-xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle className="font-headline">Your Order Details</CardTitle>
                <CardDescription>Upload an image and select your preferences.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  <FormField
                    control={form.control}
                    name="image"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-lg font-medium">1. Upload Image</FormLabel>
                        <FormControl>
                          <div className="mt-2 flex justify-center rounded-lg border-2 border-dashed border-gray-300 px-6 py-10">
                            <div className="text-center">
                              {imagePreview ? (
                                <Image src={imagePreview} alt="Image preview" width={200} height={200} className="mx-auto h-32 w-auto rounded-md object-contain" />
                              ) : (
                                <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                              )}
                              <div className="mt-4 flex text-sm leading-6 text-gray-600">
                                <label htmlFor="file-upload" className="relative cursor-pointer rounded-md font-semibold text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 hover:text-primary/80">
                                  <span>Upload a file</span>
                                  <Input id="file-upload" type="file" className="sr-only"
                                    onChange={(e) => {
                                        field.onChange(e.target.files);
                                        handleImageChange(e);
                                    }}
                                  />
                                </label>
                                <p className="pl-1">or drag and drop</p>
                              </div>
                              <p className="text-xs leading-5 text-gray-500">PNG, JPG, GIF up to 10MB</p>
                            </div>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="space-y-6 pt-2">
                      <FormField
                        control={form.control}
                        name="size"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-lg font-medium">2. Choose Size</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a print size" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {Object.entries(prices.size).map(([key, price]) => (
                                  <SelectItem key={key} value={key}>
                                    {key.replace('x', ' x ')} inches (+₦{price.toLocaleString()})
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="frame"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-lg font-medium">3. Select Frame</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a frame type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent id="framing">
                                  {Object.entries(prices.frame).map(([key, price]) => (
                                  <SelectItem key={key} value={key}>
                                      {key.replace('-', ' ').replace(/(?:^|\s)\S/g, a => a.toUpperCase())} (+₦{price.toLocaleString()})
                                  </SelectItem>
                                  ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                  </div>
                </div>
                 <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-medium">4. Shipping Address</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter your full shipping address..."
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="flex justify-between items-center bg-secondary/50 p-6 rounded-b-lg">
                  <div>
                      <p className="text-lg font-semibold">Total Price:</p>
                      <p className="text-3xl font-bold text-primary">₦{price.toLocaleString()}</p>
                  </div>
                <Button type="submit" size="lg" disabled={price === 0}>
                  Place Order <ShoppingCart className="ml-2 h-5 w-5" />
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Payment Information</DialogTitle>
            <DialogDescription>
              Use the account number for your payment and send a receipt to my whatsApp contact
            </DialogDescription>
          </DialogHeader>
          <div className="bg-muted p-4 rounded-md space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Account Number:</p>
              <p className="text-lg font-mono font-bold">123-456-7890</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">WhatsApp Contact:</p>
              <p className="text-lg font-mono font-bold">+234 801 234 5678</p>
            </div>
          </div>
          <DialogClose asChild>
            <Button type="button" variant="secondary">Close</Button>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </>
  );
}
