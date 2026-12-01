import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Skeleton from "../ui/Skeleton";

export default function CollectionInfo() {
  const { collectionId } = useParams();
  const [headerInfo, setHeaderInfo] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHeaderInfo() {
      const { data } = await axios.get(
        `https://remote-internship-api-production.up.railway.app/collection/${collectionId}`,
      );

      setHeaderInfo(data.data);
      setLoading(false);
    }
    fetchHeaderInfo();
  }, [collectionId]);

  return (
    <section id="collection-info">
      {loading ? (
        <>
          <p className="collection-info__description">
            <Skeleton
              width="50%"
              height="16px"
              marginLeft="24px"
              marginTop="8px"
            />
            <Skeleton
              width="50%"
              height="16px"
              marginLeft="24px"
              marginTop="8px"
            />
            <Skeleton
              width="50%"
              height="16px"
              marginLeft="24px"
              marginTop="8px"
            />
          </p>

          <span className="collection-info__detail">
          <Skeleton width="5%" height="12px" marginLeft="24px" marginTop="20px" />
          <Skeleton width="8%" height="12px" marginLeft="24px" marginTop="20px" />
          <Skeleton width="8%" height="12px" marginLeft="24px" marginTop="20px" />
          <Skeleton width="8%" height="12px" marginLeft="24px" marginTop="20px" />
          </span>
        </>
      ) : (
        <div className="row">
          <div className="collection-info__wrapper">
            <p className="collection-info__description">
              {headerInfo.description}
            </p>
            <div className="collection-info__details">
              <span className="collection-info__detail">
                Items
                <span className="collection-info__detail__data"> 30</span>
              </span>
              ·
              <span className="collection-info__detail">
                Created
                <span className="collection-info__detail__data">
                  {" "}
                  {headerInfo.createdDate}
                </span>
              </span>
              ·
              <span className="collection-info__detail">
                Creator earnings
                <span className="collection-info__detail__data">
                  {" "}
                  {headerInfo.creatorEarnings}%
                </span>
              </span>
              ·
              <span className="collection-info__detail">
                Chain
                <span className="collection-info__detail__data">
                  {" "}
                  {headerInfo.chain}
                </span>
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
