import { faEthereum } from "@fortawesome/free-brands-svg-icons";
import { faShoppingBag } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Skeleton from "../components/ui/Skeleton";

export default function UserPage() {
  useEffect(() => {
    async function fetchUserData() {
      const { data } = await axios.get(
        `https://remote-internship-api-production.up.railway.app/user/${id}`,
      );
      setUserData(data.data);
      setItems(data.data.items);
      setLoading(false);
    }
    fetchUserData();
  }, [id]);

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
          </div>
        </div>
      </section>

      <section id="user-items">
        <div className="row user-items__row">
          <div className="user-items__header">
            <div className="user-items__header__left">
              <span className="user-items__header__text">163 items</span>
            </div>
            <select className="user-items__header__sort">
              <option value="">Recently purchased</option>
              <option value="">Price high to low</option>
              <option value="">Price low to high</option>
            </select>
          </div>
          <div className="user-items__body">
            {new Array(10).fill(0).map((_, index) => (
              <div className="item-column" key={index}>
                <Link to={"/item"} className="item">
                  <figure className="item__img__wrapper">
                    <img
                      src={TrendingCollection}
                      alt=""
                      className="item__img"
                    />
                  </figure>
                  <div className="item__details">
                    <span className="item__details__name">Meebit #0001</span>
                    <span className="item__details__price">0.98 ETH</span>
                    <span className="item__details__last-sale">
                      Last sale: 7.45 ETH
                    </span>
                  </div>
                  <a className="item__see-more" href="#">
                    <button className="item__see-more__button">See More</button>
                    <div className="item__see-more__icon">
                      <FontAwesomeIcon icon={faShoppingBag} />
                    </div>
                  </a>
                </Link>
              </div>
            ))}
          </div>
        </div>
        <button className="collection-page__button">Load more</button>
      </section>
    </>
  );
}
