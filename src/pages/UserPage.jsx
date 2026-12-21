import { faEthereum } from "@fortawesome/free-brands-svg-icons";
import { faShoppingBag } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import TrendingCollection from "../assets/trending-collection.avif";
import axios from "axios";
import Skeleton from "../components/ui/Skeleton";

export default function UserPage() {
  const { id } = useParams();
  const [userData, setUserData] = useState({});
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [visibleCards, setVisibleCards] = useState(12);
  const [sortPrice, setSortPrice] = useState("default");
  useEffect(() => {
    async function fetchUserData() {
      const { data } = await axios.get(
        `https://remote-internship-api-production.up.railway.app/user/${id}`,
      );
      console.log(data);
      setUserData(data.data);
      setItems(data.data.items);
      setLoading(false);
    }
    fetchUserData();
  }, [id]);

  const sortedPrices = [...items].sort((a, b) => {
    if (sortPrice === "Price high to low") {
      return Number(b.price) - Number(a.price);
    }
    if (sortPrice === "Price low to high") {
      return Number(a.price) - Number(b.price);
    }
    return 0;
  });

  const skeletonCards = Array.from({ length: 12 });
  return (
    <>
      {loading ? (
        <>
          <header id="user-header">
            <Skeleton width="100%" height="100%" />
          </header>
          <section id="user-info">
            <div className="row">
              <div className="user-info__wrapper">
                <figure className="user-info__img__wrapper">
                  <Skeleton width="100%" height="100%" />
                </figure>
                <h1 className="user-info__name">
                  <Skeleton width="460px" height="40px" />
                </h1>
                <div className="user-info__details">
                  <span className="user-info__wallet">
                    <Skeleton width="124px" height="24px" />
                  </span>
                  <span className="user-info__year">
                    <Skeleton width="170px" height="24px" />
                  </span>
                </div>
              </div>
            </div>
          </section>
          <section id="user-items">
            <div className="user-items__row">
              <div className="user-items__header">
                <div
                  className="user-items__header__left"
                  style={{ marginLeft: "60px" }}
                >
                  <Skeleton width="95px" height="24px" />
                </div>
                <div
                  className="user-items__header__sort"
                  style={{ marginRight: "60px" }}
                >
                  <Skeleton width="300px" height="43px" />
                </div>
              </div>
              <div className="user-items__body">
                {skeletonCards.map((_, index) => (
                  <div className="item-column" key={index}>
                    <a className="item">
                      <figure className="item__img__wrapper">
                        <Skeleton width="100%" height="100%" />
                      </figure>
                      <div className="item__details">
                        <span className="item__details__name">
                          <Skeleton width="100px" height="20px"/></span> 
                        <span className="item__details__price">
                          <Skeleton width="75px" height="20px"/>
                        </span>
                        <span className="item__details__last-sale">
                          <Skeleton width="160px" height="20px"/>
                        </span>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <header
            style={{
              backgroundImage: `url(${userData.imageLink})`,
            }}
            id="user-header"
          />

          <section id="user-info">
            <div className="row">
              <div className="user-info__wrapper">
                <figure className="user-info__img__wrapper">
                  <img
                    src={userData.profilePicture}
                    alt=""
                    className="user-info__img"
                  />
                </figure>

                <h1 className="user-info__name">{userData.name}</h1>

                <div className="user-info__details">
                  <span className="user-info__wallet">
                    <FontAwesomeIcon
                      icon={faEthereum}
                      className="user-info__wallet__icon"
                    />
                    <span className="user-info__wallet__data">
                      {userData.walletCode}
                    </span>
                  </span>

                  <span className="user-info__year">
                    <span className="user-info__year__data">
                      Joined {userData.creationDate}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section id="user-items">
            <div className="row user-items__row">
              <div className="user-items__header">
                <div className="user-items__header__left">
                  <span className="user-items__header__text">
                    {items.length} items
                  </span>
                </div>

                <select
                  className="user-items__header__sort"
                  value={sortPrice}
                  onChange={(e) => setSortPrice(e.target.value)}
                >
                  <option value="default">Recently purchased</option>
                  <option value="Price high to low">Price high to low</option>
                  <option value="Price low to high">Price low to high</option>
                </select>
              </div>

              <div className="user-items__body">
                {sortedPrices.slice(0, visibleCards).map((item) => (
                  <div className="item-column" key={item.id}>
                    <Link to={`/item/${item.itemId}`} className="item">
                      <figure className="item__img__wrapper">
                        <img
                          src={item.imageLink}
                          alt={item.title}
                          className="item__img"
                        />
                      </figure>

                      <div className="item__details">
                        <span className="item__details__name">
                          {item.title}
                        </span>

                        <span className="item__details__price">
                          {item.price} ETH
                        </span>

                        <span className="item__details__last-sale">
                          Last sale: {item.lastSale} ETH
                        </span>
                      </div>

                      <div className="item__see-more">
                        <button
                          type="button"
                          className="item__see-more__button"
                        >
                          See More
                        </button>

                        <div className="item__see-more__icon">
                          <FontAwesomeIcon icon={faShoppingBag} />
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {visibleCards < items.length && (
              <button
                className="collection-page__button"
                onClick={() => setVisibleCards((prev) => prev + 6)}
              >
                Load more
              </button>
            )}
          </section>
        </>
      )}
    </>
  );
}
