import css from "./home.module.css";
import Image from "next/image";
import { dancingScript } from "@/app/fonts";
import tramonto from "../../public/images/tramonto.png";


/*const css: React.CSSProperties = {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
*/
//const css: React.CSSProperties = { maxHeight: "1024px", border: "1px dashed #ccc", minHeight: "120px"};

export default function Home() {
  /*function onload() {
       alert('loaded')
   }*/
  return (
    <div>
      <div className={css.imageSection}>
        <h2 className="text-5xl text-amber-900 font-thin text-center">Home Page</h2>
        <Image
          src={tramonto}
          alt="Tramonto"
          style={{ width: "auto", height: "auto" }}
          placeholder="blur"
          quality={75}
          layout="intrinsic"
          //onLoad={onload}
        />
      </div>

      <div className={css.centerPage}>
        <h1 className={`${css.title} ${dancingScript.className} animate__animated animate__tada`}>
          FrontEnd!
        </h1>
        <button className={`${css.button} ${css.primaryButton}`}>Click!</button>
      </div>
    </div>
  );
}
