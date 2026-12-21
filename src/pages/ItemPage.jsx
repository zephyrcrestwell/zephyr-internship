import { faEye, faHeart } from "@fortawesome/free-regular-svg-icons";
import {
  faShapes,
  faTag,
  faShoppingBag,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import RecommendedItems from "../components/item/RecommendedItems";
import { faEthereum } from "@fortawesome/free-brands-svg-icons";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Skeleton from "../components/ui/Skeleton";

export default function ItemPage() {
  const { id } = useParams();
  const [itemData, setItemData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saleEnd, setSaleEnd] = useState("");

  useEffect(() => {
    async function fetchItemData() {
      const { data } = await axios.get(
        `https://remote-internship-api-production.up.railway.app/item/${id}`,
      )
    console.log(data)
      setItemData(data.data);
      setLoading(false);
    }

    fetchItemData();
  }, [id]);

  useEffect(() => {
    if (!itemData.expiryDate) return;

    const saleOver = () => {
      const timeDifference =
        new Date(itemData.expiryDate).getTime() - Date.now();

      if (timeDifference <= 0) {
        setSaleEnd("Expired");
        return;
      }

      const hours = Math.floor(timeDifference / 3600000);
      const minutes = Math.floor((timeDifference % 3600000) / 60000);
      const seconds = Math.floor(((timeDifference % 3600000) % 60000) / 1000);

      setSaleEnd(`${hours}h ${minutes}m ${seconds}s`);

      saleOver();
    };

    const interval = setInterval(saleOver, 1000);

    return () => clearInterval(interval);
  }, [itemData.expiryDate]);

  return (
    <>
      <section id="item-info">
        <div className="container">
          <div className="row item-page__row">
            {loading ? (
              <>
                <div className="item-page__left">
                  <figure className="item-page__img__wrapper">
                    <Skeleton width="100%" height="100%" borderRadius="8px" />
                  </figure>
                </div>
                <div className="item-page__right">
                  <a className="item-page__collection">
                    <Skeleton width="150px" height="30px" />
                  </a>
                  <h1 className="item-page__name">
                    <Skeleton width="200px" height="40px"/>
                  </h1>
                  <span className="item-page__owner">
                    <Skeleton width="200px" height="22px"/>
                  </span>
                  <div className="item-page__details">
                    <Skeleton width="302px" height="22px"/>
                  </div>
                  <div className="item-page__sale">
                    <Skeleton width="100%" height="250px"/>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="item-page__left">
                  <figure className="item-page__img__wrapper">
                    <div className="item-page__img__details">
                      <FontAwesomeIcon
                        icon={faEthereum}
                        className="item-page__img__icon"
                      />
                      <div className="item-page__img__likes">
                        <FontAwesomeIcon
                          icon={faHeart}
                          className="item-page__img__icon"
                        />
                        <span className="item-page__img__likes__text">11</span>
                      </div>
                    </div>
                    <img
                      src={itemData.imageLink}
                      alt=""
                      className="item-page__img"
                    />
                  </figure>
                </div>
                <div className="item-page__right">
                  <Link
                    to={`/collection/${itemData.collectionId}`}
                    className="item-page__collection light-blue"
                  >
                    {itemData.collection}
                  </Link>
                  <h1 className="item-page__name">{itemData.title}</h1>
                  <span className="item-page__owner">
                    Owned by{" "}
                    <Link
                      to={`/user/${itemData.ownerId}`}
                      className="light-blue item-page__owner__link"
                    >
                      {itemData.owner}
                    </Link>
                  </span>
                  <div className="item-page__details">
                    <div className="item-page__detail">
                      <FontAwesomeIcon
                        icon={faEye}
                        className="item-page__detail__icon"
                      />
                      <span className="item-page__detail__text">
                        {itemData.views} views{" "}
                      </span>
                    </div>
                    <div className="item-page__detail">
                      <FontAwesomeIcon
                        icon={faHeart}
                        className="item-page__detail__icon"
                      />
                      <span className="item-page__detail__text">
                        {itemData.favorites} favorites
                      </span>
                    </div>
                    <div className="item-page__detail">
                      <FontAwesomeIcon
                        icon={faShapes}
                        className="item-page__detail__icon"
                      />
                      <span className="item-page__detail__text">
                        {itemData.category}{" "}
                      </span>
                    </div>
                  </div>
                  <div className="item-page__sale">
                    <div className="item-page__sale__header">
                      <div className="green-pulse"></div>
                      <span>Sale ends in {saleEnd} </span>
                    </div>
                    <div className="item-page__sale__body">
                      <span className="item-page__sale__label">
                        Current price
                      </span>
                      <div className="item-page__sale__price">
                        <span className="item-page__sale__price__eth">
                          {itemData.ethPrice} ETH
                        </span>
                        <span className="item-page__sale__price__dollars">
                          {itemData.usdPrice}
                        </span>
                      </div>
                      <div className="item-page__sale__buttons">
                        <div className="item-page__sale__buy">
                          <button className="item-page__sale__buy__button disabled">
                            Buy now
                          </button>
                          <button className="item-page__sale__buy__icon disabled">
                            <FontAwesomeIcon icon={faShoppingBag} />
                          </button>
                        </div>
                        <button className="item-page__sale__offer disabled">
                          <FontAwesomeIcon icon={faTag} />
                          Make offer
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <RecommendedItems
        collectionId={itemData.collectionId}
        currentItemId={itemData.id}
      />
    </>
  );
}
