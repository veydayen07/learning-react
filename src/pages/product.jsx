/* eslint-disable no-unused-vars */

import CardProduct from "../components/Fragments/CardProduct";
import { func, PropTypes } from "prop-types";
import Button from "./../components/Elements/Button/index";
import Counter from "../components/Fragments/Counter";
import { useEffect, useRef, useState } from "react";
import { getProduct } from "./../Services/product.service";

// const products = [
//   {
//     id: 1,
//     name: "Freya Jayawardana",
//     gen: "Generasi ke- 7",
//     description: `Freyanashifa Jayawardana, yang dikenal secara profesional sebagai
//           Freya Jayawardana dan mononim sebagai Freya, adalah seorang penyanyi
//           dan penari Indonesia, dan anggota grup idola JKT48 generasi ketujuh,
//           yang diperkenalkan pada tahun 2018.`,
//     image: "/public/img/freya_jayawardana.jpg",
//     pricePC: 5000000,
//   },
//   {
//     id: 2,
//     name: "Gita Sekar Andariini",
//     gen: "Generasi ke- 6",
//     description: `Gita Sekar Andarini, yang lebih dikenal dengan nama panggungnya, Gita JKT48, adalah salah satu penyanyi muda yang telah memikat hati banyak penggemar JKT48 di Indonesia. Dikenal dengan ikoniknya gaya rambut ponytail, Gita memiliki profil yang menarik, baik dari bakatnya dalam dunia musik, hobinya yang unik, hingga keyakinannya yang kuat.`,
//     image: "/public/img/gita_sekar_andarini.jpg",
//     pricePC: 500000,
//   },
//   {
//     id: 3,
//     name: "Kathrina Irene",
//     gen: "Generasi ke- 9",
//     description: `Kathrina merupakan salah satu anggota JKT48 generasi kesembilan. Kathrina merupakan anak ketiga dari tiga bersaudara. Salah satu kakaknya merupakan mantan anggota JKT48 generasi ketiga, yakni [[Stephanie Pricilla Indarto Putri|Stephanie Pricilla] Kathrina sudah pernah mencoba beberapa kali mendaftar menjadi salah satu member JKT48, tetapi Kathrina berhasil masuk kedalam dunia per-idol an [48 SISTER] pada audisi nya di gen 9`,
//     image: "/public/img/kathrina_irene.jpg",
//     pricePC: 1000000,
//   },
//   {
//     id: 4,
//     name: "Aurellia",
//     gen: "Generasi ke- 10",
//     description: `Aurellia adalah seorang member JKT48 asal Jakarta. Aurellia lahir pada 29 Oktober 2002. Umur Aurellia adalah 20 tahun (2022) dan belum diketahui agama yang ia anut.`,
//     image: "/public/img/aurellia.jpg",
//     pricePC: 1500000,
//   },
//   {
//     id: 5,
//     name: "Angelina Christy",
//     gen: "Generasi ke- 7",
//     description: `Angelina Christy atau Christy JKT48 adalah idol asal Jakarta, Indonesia. Sebelum menjadi member JKT48, Christy ternyata sudah lebih dulu mengawali kariernya sebagai model lho.Berkarier bersama JKT48, Christy pernah berhasil lolos di senbatsu keenam.`,
//     image: "/public/img/angelina_christy.jpg",
//     pricePC: 2000000,
//   },
//   {
//     id: 6,
//     name: "Shania Gracia",
//     gen: "Generasi ke- 3",
//     description: `Shania Gracia merupakan salah satu member yang cukup populer dari JKT48. JKT48 adalah grup idola asal Indonesia yang merupakan bagian dari AKB48, grup idola populer asal Jepang.`,
//     image: "/public/img/shania_gracia.jpg",
//     pricePC: 1000000,
//   },
//   {
//     id: 7,
//     name: "Callista Alifia",
//     gen: "Generasi ke- 10",
//     description: `Callista Alifia, atau yang lebih akrab disapa Callie, adalah salah satu member generasi ke-10 dari idol grup JKT48 yang memiliki banyak penggemar. Banyak fans yang penasaran dan ingin tahu lebih dalam mengenai sosok Callie JKT48 ini`,
//     image: "/public/img/callista_alifia.jpg",
//     pricePC: 230000,
//   },
//   {
//     id: 8,
//     name: "Azizi Asadel",
//     gen: "Generasi ke- 7",
//     description: `Azizi Shafaa Asadel (lahir 16 Mei 2004), dikenal sebagai Zee JKT48 adalah seorang penyanyi, penari, dan aktris Indonesia. Zee tergabung sebagai anggota grup idola JKT48 generasi ketujuh yang diperkenalkan pada 29 September 2018.`,
//     image: "/public/img/azizi.jpg",
//     pricePC: 500000,
//   },
//   {
//     id: 9,
//     name: "Aurellia",
//     gen: "Generasi ke- 10",
//     description: `Aurellia adalah seorang member JKT48 asal Jakarta. Aurellia lahir pada 29 Oktober 2002. Umur Aurellia adalah 20 tahun (2022) dan belum diketahui agama yang ia anut.`,
//     image: "/public/img/aurellia.jpg",
//     pricePC: 500000,
//   },
// ];

const ProductPages = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [productsss, setProductsss] = useState([]);
  const [email, setEmail] = useState("");
  const totalRef = useRef(null);
  console.log(productsss);
  useEffect(() => {
    if (localStorage.getItem("email")) {
      setEmail(localStorage.getItem("email"));
    } else {
      setEmail("Guest");
    }
    getProduct((data) => {
      setProductsss(data);
    });
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
  }, []); //utk componentDidMount, jadi []
  useEffect(() => {
    console.log(cart.length);
    if (cart.length > 0) {
      localStorage.setItem("cart", JSON.stringify(cart));
      totalRef.current.style.display = "table-row";
    } else {
      totalRef.current.style.display = "none";
    }
    setTotal(
      cart.reduce((acc, currVal) => {
        return acc + currVal.price * currVal.qty;
      }, 0)
    );
  }, [cart]); //perubahan yang ingin dipantau adalah cart (untuk componentDidUpdate), jadi ketika ada perubahan pada [cart] maka jalankan program tersebut
  // console.log(total.toString());
  console.log(cart);
  const handleAddToCart = (product) => {
    const newCart = {
      id: product.id,
      name: product.title,
      price: product.price,
      qty: 1,
    };
    // console.table(newCart);
    // setCart([...cart, newCart]);
    // console.log(cart.find());
    const existProduct = cart.find((oshi) => oshi.id === newCart.id);
    if (existProduct) {
      setCart(
        cart.map((item) => {
          return item.id === newCart.id ? { ...item, qty: item.qty + 1 } : item;
        })
      );
    } else {
      setCart([...cart, newCart]);
    }
  };
  const logout = () => {
    localStorage.removeItem("email");
    localStorage.removeItem("password");
    // window.location.reload();
    window.location.href = "/login";
  };

  function Member() {
    const member = productsss.map((product) => {
      return (
        <CardProduct key={product.id}>
          <CardProduct.header price={product.pricePC} image={product.image} />
          <CardProduct.body name={product.name}>
            {product.description}
          </CardProduct.body>
          <CardProduct.footer gen={product.gen} />
        </CardProduct>
      );
    });
    return member;
  }
  return (
    <>
      <div className="h-20 bg-blue-600 flex items-center text-white justify-end px-10">
        {email}
        <Button classname="bg-red-600 ml-5" type="button" onClick={logout}>
          Log out
        </Button>
      </div>
      <div className="justify-center py-5 flex flex-wrap">
        <div className="w-3/4 flex flex-wrap">
          {" "}
          {/* <Member /> */}
          {productsss.map((product) => {
            return (
              <CardProduct key={product.id}>
                <CardProduct.header
                  price={product.price}
                  image={product.image}
                />
                <CardProduct.body name={product.title.substring(0, 20)}>
                  {product.description.substring(0, 50)}...
                </CardProduct.body>
                <CardProduct.footer
                  handleClick={() => handleAddToCart(product)}
                  gen={product.category}
                />
              </CardProduct>
            );
          })}
        </div>
        <div className="w-1/4">
          <h1 className="text-3xl font-bold text-blue-600">Cart</h1>
          <table className="">
            <thead>
              <tr>
                <th>Nama product</th>
                <th>Harga</th>
                <th>Qty</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => {
                return (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>
                      {item.price.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })}
                    </td>
                    <td>{item.qty}</td>
                    <td>
                      {(item.qty * item.price).toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                        minimumFractionDigits: 0,
                      })}
                    </td>
                  </tr>
                );
              })}
              <tr ref={totalRef}>
                <td className="font-bold" colSpan={2}>
                  Total
                </td>
                <td className="font-bold" colSpan={2}>
                  {total.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="flex w-100 justify-center my-4">
        <Counter></Counter>
      </div>
    </>
  );
};

export default ProductPages;
