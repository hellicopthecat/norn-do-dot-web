"use client";

import {useCallback, useEffect} from "react";

export default function HomePage({at}: {at?: string}) {
  console.log(at);

  const fetching = useCallback(async () => {
    await fetch("http://localhost:8080/routine", {
      method: "GET",
      headers: {
        authorization: `Bearer ${at}`,
      },
    });
  }, [at]);

  useEffect(() => {
    fetching();
  }, [fetching]);
  return <div></div>;
}
