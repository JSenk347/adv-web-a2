/**
 * App shell: header, routes and the Favorites/About dialogs.
 * @owner Jordan
 * TODO:
 * - routes: "/" GalleryView, "/artists" ArtistView, "/paintings" PaintingFilterView
 * - render FavoritesDialog and AboutDialog with the state below
 */
import { useState } from "react";
import Header from "./components/Header";
import Loading from "./components/Loading";
import { useData } from "./context/DataContext";
import { PaintingTable } from "./components/PaintingTable";
import { PaintingDialog } from "./components/PaintingDialog";

// example data for painting table
const SAMPLE_PAINTINGS = [
  {
    "paintingID": 441,
    "imageFileName": 114020,
    "title": "Madonna Enthroned",
    "yearOfWork": 1310,
    "medium": "Tempura on Wood",
    "width": 325,
    "height": 204,
    "copyrightText": "Public domain",
    "description": "Madonna Enthroned, also known as the Ognissanti Madonna, is a painting by the Italian late medieval artist Giotto di Bondone, housed in the Uffizi Gallery of Florence, Italy. It is generally dated to around 1310. The painting has a traditional Christian subject, representing the Virgin Mary and the Christ Child seated on her lap, with saints surrounding the two. It is celebrated often as the first painting of the Renaissance due to its newfound naturalism and escape from the constraints of Gothic art.",
    "museumLink": "http://www.uffizi.firenze.it/catalogo/",
    "wikiLink": "https://en.wikipedia.org/wiki/Ognissanti_Madonna",
    "jsonAnnotations": "{\"safeSearchAnnotation\":{\"violence\":1,\"racy\":1},\"dominantColors\":[{\"color\":{\"red\":19,\"green\":18,\"blue\":20},\"web\":\"#131214\",\"name\":\"Blackcurrant\"},{\"color\":{\"red\":207,\"green\":152,\"blue\":64},\"web\":\"#CF9840\",\"name\":\"Anzac\"},{\"color\":{\"red\":116,\"green\":69,\"blue\":19},\"web\":\"#744513\",\"name\":\"Raw Umber\"},{\"color\":{\"red\":153,\"green\":142,\"blue\":168},\"web\":\"#998EA8\",\"name\":\"Cold Purple\"},{\"color\":{\"red\":92,\"green\":47,\"blue\":4},\"web\":\"#5C2F04\",\"name\":\"Baker's Chocolate\"},{\"color\":{\"red\":196,\"green\":156,\"blue\":67},\"web\":\"#C49C43\",\"name\":\"Roti\"}]}",
    "artist": {
      "firstName": null,
      "lastName": "Giotto"
    },
    "gallery": {
      "galleryName": "Uffizi Museum",
      "galleryCity": "Florence"
    }
  },
  {
    "paintingID": 579,
    "imageFileName": 112020,
    "title": "Self-Portrait",
    "yearOfWork": 1630,
    "medium": "Oil on canvas",
    "width": 65,
    "height": 74,
    "copyrightText": "Open Access",
    "description": "Judith Leyster's Self-Portrait exudes self-confidence in her abilities, and it has become one of the National Gallery of Art's most popular Dutch paintings. Leyster has depicted herself at her easel, briefly interrupting work on a painting of a violin player to interact with the viewer. The momentary quality of the portrait and the vigorous brushwork echo the work of Frans Hals.",
    "museumLink": "http://www.nga.gov/content/ngaweb/Collection/art-object-page.37003.html",
    "wikiLink": null,
    "jsonAnnotations": "{\"safeSearchAnnotation\":{\"violence\":1,\"racy\":1},\"dominantColors\":[{\"color\":{\"red\":121,\"green\":118,\"blue\":92},\"web\":\"#79765C\",\"name\":\"Kokoda\"},{\"color\":{\"red\":24,\"green\":21,\"blue\":22},\"web\":\"#181516\",\"name\":\"Rustic Red\"},{\"color\":{\"red\":93,\"green\":85,\"blue\":63},\"web\":\"#5D553F\",\"name\":\"Millbrook\"},{\"color\":{\"red\":80,\"green\":78,\"blue\":68},\"web\":\"#504E44\",\"name\":\"Merlin\"},{\"color\":{\"red\":220,\"green\":180,\"blue\":141},\"web\":\"#dcb48d\",\"name\":\"Brandy\"},{\"color\":{\"red\":143,\"green\":108,\"blue\":86},\"web\":\"#8f6c56\",\"name\":\"Leather\"}]}",
    "artist": {
      "firstName": "Judith",
      "lastName": "Leyster"
    },
    "gallery": {
      "galleryName": "National Gallery of Art",
      "galleryCity": "Washington, DC"
    }
  },
  {
    "paintingID": 45,
    "imageFileName": 17020,
    "title": "Women in the Garden",
    "yearOfWork": 1866,
    "medium": "Oil on canvas",
    "width": 205,
    "height": 255,
    "copyrightText": "&copy; Home",
    "description": "Women in the Garden (French: Femmes au jardin) is an oil painting begun in 1866 by French artist Claude Monet when he was 26. It is a large work painted en plein air; the size of the canvas necessitated Monet painting its upper half with the canvas lowered into a trench he had dug, so that he could maintain a single point of view for the entire work. The setting is the garden of a property he was renting. His companion Camille posed for the figures. Monet finished the work indoors, and used magazine illustrations to render fashionable clothing",
    "museumLink": "http://www.musee-orsay.fr/en/collections/works-in-focus/search/commentaire/commentaire_id/femmes-au-jardin-343.html",
    "wikiLink": "http://en.wikipedia.org/wiki/Women_in_the_Garden",
    "jsonAnnotations": "{\"safeSearchAnnotation\":{\"violence\":1,\"racy\":1},\"dominantColors\":[{\"color\":{\"red\":93,\"green\":81,\"blue\":61},\"web\":\"#5D513D\",\"name\":\"Judge Grey\"},{\"color\":{\"red\":205,\"green\":195,\"blue\":172},\"web\":\"#CDC3AC\",\"name\":\"Parchment\"},{\"color\":{\"red\":126,\"green\":115,\"blue\":94},\"web\":\"#7E735E\",\"name\":\"Stonewall\"},{\"color\":{\"red\":184,\"green\":186,\"blue\":180},\"web\":\"#b8bab4\",\"name\":\"Tasman\"},{\"color\":{\"red\":171,\"green\":180,\"blue\":195},\"web\":\"#abb4c3\",\"name\":\"Echo Blue\"},{\"color\":{\"red\":122,\"green\":130,\"blue\":89},\"web\":\"#7a8259\",\"name\":\"Finch\"}]}",
    "artist": {
      "firstName": "Claude",
      "lastName": "Monet"
    },
    "gallery": {
      "galleryName": "Musee d`Orsay",
      "galleryCity": "Paris"
    }
  }
];

export default function App() {
  const { loading, error } = useData();
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [selectedPainting, setSelectedPainting] = useState(null);

  function closePaintingDialog() {
    setSelectedPainting(null);
  }

  return (
    <div className="flex h-dvh flex-col">
      <Header onFavorites={() => setFavoritesOpen(true)} onAbout={() => setAboutOpen(true)} />
      {loading && <Loading />}
      {error && (
        <div role="alert" className="alert alert-error m-4">
          Could not load data: {error.message}
        </div>
      )}
      {/* Example usage of painting table */}
      <div className="ml-auto w-2/5 flex-1 min-h-0 overflow-y-auto border rounded m-4">
        <PaintingTable
          paintings={SAMPLE_PAINTINGS}
          columns={["thumb", "artist", "title", "year"]}
          sortable={["artist", "title", "year"]}
          onSelect={setSelectedPainting}
        />
      </div>
      <PaintingDialog painting={selectedPainting} onClose={closePaintingDialog} />
    </div>
  );
}
