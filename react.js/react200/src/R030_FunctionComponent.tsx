import React from "react";

interface R030Props {
  contents: string;
}

function R030_FunctionComponent(props: R030Props) {
  let { contents } = props;
  return <h2>{contents}</h2>;
}

export default R030_FunctionComponent;
