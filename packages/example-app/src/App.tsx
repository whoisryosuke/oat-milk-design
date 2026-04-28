import { useState } from "react";
import { css } from "@whoisryosuke/oat-milk-styled-system/css";
import { Box, Stack } from "@whoisryosuke/oat-milk-styled-system/jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Stack>
      <div
        className={css({
          color: "blue.4",
        })}
      >
        Test
      </div>
      <Box color="crimson.4">Test 2</Box>
    </Stack>
  );
}

export default App;
