import { auth } from "@/lib/firebase";

export default function Home() {
  return (
    <main className="p-8">Firebase ready: {auth.app.options.projectId}</main>
  );
}
