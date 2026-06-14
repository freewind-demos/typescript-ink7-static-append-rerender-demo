#!/usr/bin/env node
import { Box, Static, Text, render, useApp, useInput } from "ink";
import { type FC, useEffect, useState } from "react";

// Ink 路径 B：hasStaticOutput — items.length 增加 → log.clear + write(static) + log(dynamic)
// 故意保持 dynamic 仅 3 行，避免 clearTerminal(A1-A4)

type StaticRow = {
  id: string;
  label: string;
};

const App: FC = () => {
  const { exit } = useApp();
  const [tick, setTick] = useState(0);
  const [staticRows, setStaticRows] = useState<StaticRow[]>([
    { id: "1", label: "▓ STATIC-1 ▓ 启动即有（已 commit）" },
  ]);

  useEffect(() => {
    const appendTimer = setTimeout(() => {
      process.stderr.write("[B] Static items.length 1 → 2：触发 hasStaticOutput 路径\n");
      setStaticRows((current) => [
        ...current,
        { id: "2", label: "▓ STATIC-2 ▓ 3s 追加（观察 Static 区跳变）" },
      ]);
    }, 3000);

    return () => clearTimeout(appendTimer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((value) => value + 1);
    }, 200);

    return () => clearInterval(timer);
  }, []);

  useInput((input) => {
    if (input === "q") {
      exit();
    }

    if (input === "a") {
      const nextId = String(staticRows.length + 1);
      process.stderr.write(`[B] manual append static row ${nextId}\n`);
      setStaticRows((current) => [
        ...current,
        { id: nextId, label: `▓ STATIC-${nextId} ▓ 手动追加` },
      ]);
    }
  });

  return (
    <Box flexDirection="column">
      <Static items={staticRows}>
        {(row) => (
          <Text bold color="green" key={row.id}>
            {row.label}
          </Text>
        )}
      </Static>

      <Box flexDirection="column" marginTop={1}>
        <Text bold>Ink B · hasStaticOutput（非 clearTerminal）</Text>
        <Text dimColor>3s 自动 +1 Static 行 | 按 a 再追加 | dynamic 仅 3 行不超屏 | tick={tick} | q 退出</Text>
        <Text>dynamic line 1</Text>
        <Text>dynamic line 2</Text>
        <Text>dynamic line 3</Text>
      </Box>
    </Box>
  );
};

render(<App />);
