import React from "react";
import { css } from "styled-system/css";
import { Flex } from "styled-system/jsx";

type Props = {};

const PandaTest = (props: Props) => {
  return (
    <Flex
      className={css({
        color: "crimson.3",
      })}
    >
      PandaTest
    </Flex>
  );
};

export default PandaTest;
