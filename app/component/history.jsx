"use client";
import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";

import { Apple, ArrowLeft, Eye, History } from "lucide-react";
import { hydrateStore, removetrancestion } from "../Redux/Expence";

function HistoryContent() {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const idFromUrl = searchParams.get("id");

  const { expence, income, transection } = useSelector(
    (state) => state.expence
  );

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    dispatch(hydrateStore());
  }, [dispatch]);

  useEffect(() => {
    if (idFromUrl && transection.length > 0) {
      const match = transection.find((t) => String(t.id) === String(idFromUrl));
      if (match) setSelectedItem(match);
    }
  }, [idFromUrl, transection]);

  const filteredList = transection.filter((item) => {
    const matchType =
      filter === "all"
        ? true
        : filter === "income"
        ? item.amount > 0
        : item.amount < 0;

    const matchText =
      item.Name.toLowerCase().includes(search.toLowerCase()) ||
      (item.category &&
        item.category.toLowerCase().includes(search.toLowerCase()));

    return matchType && matchText;
  });

  const handleDelete = (id) => {
    dispatch(removetrancestion(id));
    if (selectedItem?.id === id) setSelectedItem(null);
  };

  return (
    <div className="parent">
      <div className="expence history-expence">
        <div className="history-header-row">
          <h1>
            <Apple className="apple" /> transaction <span>history</span>
          </h1>
          <Link href="/" className="back-link">
            <ArrowLeft size={13} /> back
          </Link>
        </div>

        <div className="history-stats">
          <div className="mini-stat">
            
            <span>total entries</span>
            <strong>{transection.length}</strong>
          </div>
          <div className="mini-stat">
            <span>total income</span>
            <strong className="amt-income">+${income}</strong>
          </div>
          <div className="mini-stat">
            <span>total expense</span>
            <strong className="amt-expense">-${expence}</strong>
          </div>
        </div>

        {selectedItem && (
          <div className="detail-card-box">
            <div className="detail-card-top">
              <span
                className={`detail-badge ${
                  selectedItem.amount > 0 ? "badge-inc" : "badge-exp"
                }`}
              >
                {selectedItem.amount > 0 ? "+ income" : "- expense"}
              </span>
              <button
                type="button"
                className="close-btn"
                onClick={() => setSelectedItem(null)}
              >
                close
              </button>
            </div>

            <div className="detail-main-row">
              <h4>{selectedItem.Name}</h4>
              <span
                className={`transection-amt ${
                  selectedItem.amount > 0 ? "amt-income" : "amt-expense"
                }`}
              >
                {selectedItem.amount > 0
                  ? `+$${selectedItem.amount}`
                  : `-$${Math.abs(selectedItem.amount)}`}
              </span>
            </div>

            <div className="detail-meta-list">
              <span>id: #{selectedItem.id}</span>
              <span>category: {selectedItem.category || "general"}</span>
              <span>date & time: {selectedItem.date || "n/a"}</span>
              <span>
                note: {selectedItem.note ? selectedItem.note : "no extra note"}
              </span>
            </div>
          </div>
        )}

        <div className="content-box">
          <h3>
            all records <History className="history" />
          </h3>

          <div className="filter-bar">
            <input
              type="text"
              placeholder="search description or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="filter-tabs">
              {["all", "income", "expense"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`tab-btn ${filter === tab ? "active-tab" : ""}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="addtransection">
            {filteredList.length === 0 ? (
              <p className="empty-msg">no matching transactions found.</p>
            ) : (
              filteredList.map((element) => {
                const isIncome = element.amount > 0;
                const isSelected = selectedItem?.id === element.id;
                return (
                  <div
                    key={element.id}
                    className={`transection-row ${
                      isIncome ? "row-income" : "row-expense"
                    } ${isSelected ? "row-active" : ""}`}
                  >
                    <div className="transection-name">
                      <span>{element.Name}</span>
                      <span className="transection-sub">
                        {element.category || "general"} • {element.date || ""}
                      </span>
                    </div>

                    <div className="transection-right">
                      <span
                        className={`transection-amt ${
                          isIncome ? "amt-income" : "amt-expense"
                        }`}
                      >
                        {isIncome
                          ? `+$${element.amount}`
                          : `-$${Math.abs(element.amount)}`}
                      </span>

                      <button
                        type="button"
                        className="btn-details"
                        onClick={() => setSelectedItem(element)}
                      >
                        <Eye size={11} /> details
                      </button>

                      <button
                        type="button"
                        id="btn-delete"
                        onClick={() => handleDelete(element.id)}
                      >
                        delete
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HistoryPage() {
  return (
    <Suspense fallback={<div className="parent">loading history...</div>}>
      <HistoryContent />
    </Suspense>
  );
}