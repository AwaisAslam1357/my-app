"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import {
  addtransection,
  removetrancestion,
  hydrateStore,
} from "../Redux/Expence";
import {
  Apple,
  ArrowDownCircle,
  ArrowUpCircle,
  History,
  Wallet,
  Eye,
} from "lucide-react";

const Componet = () => {
  const [Names, setName] = useState("");
  const [Amounts, setamount] = useState("");
  const [txType, setTxType] = useState("expense"); // "income" | "expense"
  const [category, setCategory] = useState("Food");
  const [note, setNote] = useState("");

  const dispatch = useDispatch();
  const { expence, income, transection } = useSelector(
    (state) => state.expence
  );

  useEffect(() => {
    dispatch(hydrateStore());
  }, [dispatch]);

  const currentbalance = income - expence;

  function showdescription(e) {
    setamount(e.target.value);
  }

  function handleAddTransaction() {
    if (!Names.trim() || !Amounts || Number(Amounts) <= 0) return;

    const numericVal = Math.abs(Number(Amounts));
    const finalAmount = txType === "expense" ? -numericVal : numericVal;

    dispatch(
      addtransection({
        Name: Names.trim(),
        amount: finalAmount,
        category,
        note: note.trim(),
      })
    );

    setamount("");
    setName("");
    setNote("");
  }

  return (
    <div className="parent">
      <div className="expence">
        <div className="top-header">
          <h1>
            <Apple className="apple" /> expense <span>tracker</span>
          </h1>
          <Link href="/routes/history" className="history-link-btn">
            <History size={13} /> history
          </Link>
        </div>

        <div className="balance">
          <div className="balance-box">
            <div className="balance-box-1">
              <h4 className="balance-h4">current balance</h4>
              <h2>${currentbalance}</h2>
            </div>
            <div className="balance-box-2">
              <Wallet className="wallet" />
            </div>
          </div>
        </div>

        <div className="income-expences-box">
          <div className="income">
            <h3>income</h3>
            <h3 className="income-expences-h3">
              ${income} <ArrowUpCircle className="arrow" />
            </h3>
          </div>
          <div className="expences">
            <h3>expense</h3>
            <h3 className="income-expences-h3">
              ${expence} <ArrowDownCircle className="arrow" />
            </h3>
          </div>
        </div>

        <div className="content-box">
          <div className="content-header">
            <h3>
              transactions <History className="history" />
            </h3>
            {transection.length > 0 && (
              <Link href="/routes/history" className="see-all-btn">
                view all ({transection.length})
              </Link>
            )}
          </div>
          <hr />

          <div className="addtransection">
            {transection.length === 0 ? (
              <p className="empty-msg">
                no transactions yet. add one below!
              </p>
            ) : (
              transection.slice(0, 4).map((element) => {
                const isIncome = element.amount > 0;
                return (
                  <div
                    key={element.id}
                    className={`transection-row ${
                      isIncome ? "row-income" : "row-expense"
                    }`}
                  >
                    <div className="transection-name">
                      <span>{element.Name}</span>
                      <span className="transection-sub">
                        {element.category} • {element.date}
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

                      <Link
                        href={`/history?id=${element.id}`}
                        className="btn-details"
                        title="view details"
                      >
                        <Eye size={11} /> details
                      </Link>

                      <button
                        onClick={() => dispatch(removetrancestion(element.id))}
                        id="btn-delete"
                        type="button"
                      >
                        delete
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="input-box">
            <h3>add transactions</h3>

            <div className="type-switch">
              <button
                type="button"
                className={`type-btn ${txType === "income" ? "active-inc" : ""}`}
                onClick={() => setTxType("income")}
              >
                + income
              </button>
              <button
                type="button"
                className={`type-btn ${txType === "expense" ? "active-exp" : ""}`}
                onClick={() => setTxType("expense")}
              >
                - expense
              </button>
            </div>

            <div className="transections">
              <p>description</p>
              <input
                value={Names}
                placeholder="transaction description"
                onChange={(e) => setName(e.target.value)}
                type="text"
              />
            </div>

            <div className="field-grid">
              <div className="Amount extra-field">
                <p>amount ($)</p>
                <input
                  placeholder="e.g. 100"
                  value={Amounts}
                  onChange={showdescription}
                  type="number"
                  min="1"
                />
              </div>

              <div className="extra-field">
                <p>category</p>
                <select
                  className="cool-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Food">food</option>
                  <option value="Salary">salary</option>
                  <option value="Bills">bills</option>
                  <option value="Shopping">shopping</option>
                  <option value="Travel">travel</option>
                  <option value="Other">other</option>
                </select>
              </div>
            </div>

            <div className="extra-field">
              <p>note (optional)</p>
              <input
                value={note}
                placeholder="short detail..."
                onChange={(e) => setNote(e.target.value)}
                type="text"
              />
            </div>

            <button
              onClick={handleAddTransaction}
              id="btn"
              type="button"
            >
              +add transactions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Componet;