import { useGetListingsQuery } from "../../app/api";
import { Loading } from "../../components/ui/Loading";
import { ListingCard } from "./ListingCard";

export function ListingsPage() {
  const { data: listings = [], isLoading, isError } = useGetListingsQuery({});

  if (isLoading) {
    return <Loading text="Cargando anuncios..." />;
  }

  if (isError) {
    return <p className="error">No se han podido cargar los anuncios.</p>;
  }

  return (
    <>
      <h1>Anuncios</h1>
      <div className="grid">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </>
  );
}