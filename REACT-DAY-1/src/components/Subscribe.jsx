import React from 'react';
import { useState } from 'react';

function Subscribe() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div>
      {subscribed ?  (
      <div>
        <button id="unsub"onClick={() => setSubscribed(false)}>Unsubscribed</button></div>) : (
        <button id="sub" onClick={() => setSubscribed(true)}>Subscribe</button>
      )}
      <br />
    </div>
  );
}

export default Subscribe;
