import NotsClient from "@/Components/NotsClient";

async function GetNots(){
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/notes`, {
      cache: 'no-store'
    });
    const result = await response.json();
    
    if (result.success) {
      return result.data.map((note) => ({
        ...note,
        _id: note._id.toString(),
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching notes:", error);
    return [];
  }
}

export default async function Home() {
  const notes = await GetNots();
  
  return (
   <>
    <NotsClient initailNots={notes}/>
   </>
  );
}
