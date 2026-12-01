import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { NewsCard } from "@/components/NewsCard";

export default function Home() {
  return (
    <div className="bg-[#fdf9f1]">
      <Header />
      <Hero />
      <div className="flex gap-4 m-auto w-fit">
        <NewsCard title="Hello world" desc="akajkldsajflds" />
        <NewsCard title="Bye world" desc="mcnxv,cnx,mv" />
        <NewsCard title="Wassap world" desc="123412341" />
        <NewsCard title="Sainu world" desc="vncx mvnx cm" />
      </div>
    </div>
  );
}
