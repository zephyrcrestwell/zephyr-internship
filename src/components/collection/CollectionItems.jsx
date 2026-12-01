import { faEye } from "@fortawesome/free-regular-svg-icons";
import { faShoppingBag } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useParams } from "react-router-dom";
import Skeleton from "../ui/Skeleton";

export default function CollectionItems({ collection }) {
  const { collectionId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCards, setVisibleCards] = useState(12);
  const [sortPrice, setSortPrice] = useState("default");

  useEffect(() => {
    async function fetchItemDetails() {
      const { data } = await axios.get(
        `https://remote-internship-api-production.up.railway.app/collection/${collectionId}`,
      );
      setItems(data.data.items);
      setLoading(false);
    }
    fetchItemDetails();
  }, [collectionId]);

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
    <section id="collection-items">
      <div className="row collection-items__row">
        {loading ? (
          <>
            <div className="collection-items__header">
              <div className="collection-items__header__left">
                <span className="collection-items__header__live">
                  <Skeleton width="50px" height="18px" />
                </span>

                <span className="collection-items__header__results">
                  <Skeleton width="80px" height="18px" />
                </span>
              </div>

              <Skeleton width="210px" height="40px" />
            </div>
            <div className="collection-items__body">
              {skeletonCards.map((_, index) => (
                <div className="item-column" key={index}>
                  <div className="item">
                    <figure className="item__img__wrapper">
                      <Skeleton
                        width="100%"
                        height="220px"
                        borderRadius="8px"
                      />
                    </figure>

                    <div className="item__details">
                      <Skeleton width="25%" height="14px" />
                      <Skeleton width="25%" height="14px" />
                      <Skeleton width="60%" height="12px" />
                    </div>

                    <div className="item__see-more">
                      <Skeleton width="100%" height="35px" borderRadius="6px" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="collection-items__header">
              <div className="collection-items__header__left">
                <span className="collection-items__header__live">
                  <div className="green-pulse"></div>
                  Live
                </span>
                <span className="collection-items__header__results">
                  30 results
                </span>
              </div>
              <select
                value={sortPrice}
                onChange={(e) => setSortPrice(e.target.value)}
                className="collection-items__header__sort"
              >
                <option default>Default</option>
                <option value="Price high to low">Price high to low</option>
                <option value="Price low to high">Price low to high</option>
              </select>
            </div>
            <div className="collection-items__body">
              {sortedPrices?.slice(0, visibleCards).map((item) => (
                <div className="item-column" key={item.id}>
                  <Link to={"/item"} className="item">
                    <figure className="item__img__wrapper">
                      <img src={item?.imageLink} alt="" className="item__img" />
                    </figure>
                    <div className="item__details">
                      <span className="item__details__name">{item?.title}</span>
                      <span className="item__details__price">
                        {(Math.ceil(Number(item?.price) * 1000) / 1000).toFixed(
                          3,
                        )}
                      </span>
                      <span className="item__details__last-sale">
                        Last sale: {item?.lastSale} ETH
                      </span>
                    </div>
                    <div className="item__see-more">
                      <button className="item__see-more__button">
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
          </>
        )}
        {visibleCards < items.length && (
          <button
            className="collection-page__button"
            onClick={() => setVisibleCards((prev) => prev + 6)}
          >
            Load more
          </button>
        )}
      </div>
    </section>
  );
}
