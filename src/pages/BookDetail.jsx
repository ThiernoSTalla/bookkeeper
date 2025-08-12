import { useParams } from "react-router-dom";

export default function BookDetail() {
    const { id } = useParams();

    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold">Détails du livre #{id}</h2>
            <p>Plus d'informations sur ce livre</p>
        </div>
    );
}