import { useState } from "react";
import { Button, Container } from "@mui/material";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import HomeIcon from "@mui/icons-material/Home";
import MicIcon from "@mui/icons-material/Mic";
import BarChartIcon from "@mui/icons-material/BarChart";

import Mascot from "./components/Mascot";
import SubtitleEngine from "./components/SubtitleEngine";
import PlantAnimation from "./components/PlantAnimation";
import UpdateDemo from "./components/UpdateDemo";

import { addPoints } from "./utils/points";

export default function App() {
  const [text, setText] = useState("Hello Farmer. Ready to grow today?");
  const [speaking, setSpeaking] = useState(true);

  const [nav, setNav] = useState(0);
  const [mode, setMode] = useState("home");

  const action = (type) => {
    setSpeaking(true);

    if (type === "plant") {
      setText("Let's plant a tree. Tree planted successfully. Plus one point.");
      setMode("plant");
    }
    if (type === "water") {
      setText("Watering your crops. Water complete. Plus one point.");
    }
    if (type === "update") {
      setText("Measuring your tree. Growth recorded. Plus two points.");
      setMode("update");
    }

    addPoints(type);
  };

  return (
    <>
      <Container
        maxWidth="sm"
        style={{
          textAlign: "center",
          paddingTop: "20px",
          paddingBottom: "80px"
        }}
      >
        <Mascot speaking={speaking} />
        <SubtitleEngine text={text} />

        {mode === "plant" && <PlantAnimation />}
        {mode === "update" && <UpdateDemo />}

        <Button
          fullWidth
          variant="contained"
          sx={{ my: 1, height: 60 }}
          onClick={() => action("plant")}
        >
          🌱 Plant
        </Button>

        <Button
          fullWidth
          variant="contained"
          sx={{ my: 1, height: 60 }}
          onClick={() => action("water")}
        >
          💧 Water
        </Button>

        <Button
          fullWidth
          variant="contained"
          sx={{ my: 1, height: 60 }}
          onClick={() => action("update")}
        >
          🔄 Update
        </Button>
      </Container>

      <BottomNavigation
        value={nav}
        onChange={(event, newValue) => {
          setNav(newValue);
          if (newValue === 0) setMode("home");
        }}
        sx={{
          position: "fixed",
          bottom: 0,
          width: "100%"
        }}
      >
        <BottomNavigationAction label="Home" icon={<HomeIcon />} />
        <BottomNavigationAction label="Coach" icon={<MicIcon />} />
        <BottomNavigationAction label="Analyze" icon={<BarChartIcon />} />
      </BottomNavigation>
    </>
  );
}