import "./styles.css";
import Banner from "../../assets/banner.jpg";
import Banner1 from "../../assets/banner-1.jpg";
import Banner2 from "../../assets/banner-2.png";
import Banner3 from "../../assets/banner-3.png";
import Banner4 from "../../assets/banner-4.png";
import Banner5 from "../../assets/banner-5.jpg";
import Banner6 from "../../assets/banner-6.jpg";
import BannerPostTrailer from "../../assets/poster-trailer.jpg";
import { RowsPhotoAlbum } from "react-photo-album";
import "react-photo-album/rows.css";

const photos = [
  {
    src: Banner1,
    width: 400,
    height: 600,
  },
  {
    src: Banner2,
    width: 600,
    height: 350,
  },
  {
    src: Banner3,
    width: 400,
    height: 200,
  },
  {
    src: Banner4,
    width: 400,
    height: 200,
  },
  {
    src: Banner5,
    width: 700,
    height: 300,
  },
  {
    src: Banner,
    width: 900,
    height: 500,
  },
  {
    src: BannerPostTrailer,
    width: 600,
    height: 400,
  },
  {
    src: Banner6,
    width: 600,
    height: 300,
  },
];

function Fotos() {
  return (
    <div className="container-photos">
      <div className="content-photos">
        <RowsPhotoAlbum photos={photos} />
      </div>
    </div>
  );
}

export default Fotos;
