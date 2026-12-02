import Counter from "@/components/counter";
import Clock from "@/components/Clock";
export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">My Counters</h1>
      <Counter title="Apples" />
      <Counter title="Oranges" />
      <Counter title="banana" />
      <Clock />
    </main>
  );
}
