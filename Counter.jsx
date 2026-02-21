import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [warning, setWarning] = useState(false)

  const increase = () => 
    setCount(count + 1);
  const decrease = () => 
  {
   if (count === 0) {
      setWarning(true);
    } else {
      setCount(count - 1);
      setWarning(false);
    }
  }
  const reset = () => setCount(0);

  return (
    <>
      <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-info">
        <div className="row w-100 justify-content-center">
          <div className="col-12 col-sm-10 col-md-6 col-lg-4">
            <div className="card shadow-lg border-0 rounded-4 text-center p-4">
              <h2 className="fw-bold text-primary mb-3">Counter App</h2>

              <div className="display-3 fw-bold text-dark mb-4">
                {count}
              </div>

              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <button
                  onClick={decrease}
                  disabled={count==0}
                  className="btn btn-danger px-4 py-2 "
                > Decrease -
              {warning && (
                <div className="text-white mt-2 fw-semibold">
                  Counter cannot go below 0
                </div>
              )}
                </button>

                <button
                  onClick={reset}
                  className="btn btn-secondary px-4 py-2 "
                >
                  Reset
                </button>

                <button
                  onClick={increase}
                  className="btn btn-success px-4 py-2"
                >
                  Increase +
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
