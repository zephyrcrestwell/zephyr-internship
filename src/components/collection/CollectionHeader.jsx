import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Skeleton from "../ui/Skeleton";

export default function CollectionHeader() {
  const { collectionId } = useParams();
  const [headerItems, setHeaderItems] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHeaderDetails() {
      const { data } = await axios.get(
        `https://remote-internship-api-production.up.railway.app/collection/${collectionId}`,
      );
      setHeaderItems(data.data);
      setLoading(false);
    }

    fetchHeaderDetails();
  }, [collectionId]);
  return (
    <>
      {loading ? (
       <div className="collection-header__content">
        <Skeleton width="100%" height="340px" />
       </div>
      ) : (
        <header
          style={{
            backgroundImage: `url('${headerItems.imageLink}')`,
          }}
          id="collection-header"
        >
          <div className="row collection-header__row">
            <div className="collection-header__content">
              <div className="collection-header__left">
                <img
                  src={headerItems.logo}
                  alt=""
                  className="collection-header__img"
                />
                <div className="collection-header__name">
                  {headerItems.title}
                </div>
                <Link to={"/user"} className="collection-header__author">
                  C352B5
                </Link>
              </div>
              <div className="collection-header__right">
                <div className="collection-header__columns">
                  <div className="collection-header__column">
                    <span className="collection-header__column__data">
                      <span className="semibold">
                        {headerItems.totalVolume}
                      </span>{" "}
                      ETH
                    </span>
                    <span className="collection-header__column__label">
                      Total volume
                    </span>
                  </div>
                  <div className="collection-header__column">
                    <span className="collection-header__column__data">
                      <span className="semibold">{headerItems.floor}</span> ETH
                    </span>
                    <span className="collection-header__column__label">
                      Floor price
                    </span>
                  </div>
                  <div className="collection-header__column">
                    <span className="collection-header__column__data">
                      <span className="semibold">{headerItems.bestOffer}</span>{" "}
                      ETH
                    </span>
                    <span className="collection-header__column__label">
                      Best offer
                    </span>
                  </div>
                  <div className="collection-header__column">
                    <span className="collection-header__column__data">
                      <span className="semibold">{headerItems.listed}%</span>
                    </span>
                    <span className="collection-header__column__label">
                      Listed
                    </span>
                  </div>
                  <div className="collection-header__column">
                    <span className="collection-header__column__data">
                      <span className="semibold">{headerItems.owners}</span>
                    </span>
                    <span className="collection-header__column__label">
                      Owners (Unique)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
      )}{" "}
    </>
  );
}
