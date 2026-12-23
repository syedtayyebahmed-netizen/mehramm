import { QueueView } from "../queue-view";

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  return <QueueView view="verification" selectedId={id} />;
}
