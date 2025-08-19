
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function App() {
  const [level, setLevel] = useState(null);

  const handleTest = () => {
    const levels = ["A1", "A2", "B1", "B2", "C1"];
    const randomLevel = levels[Math.floor(Math.random() * levels.length)];
    setLevel(randomLevel);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center">Language School App</h1>
      
      <section>
        <h2 className="text-xl font-semibold mb-2">Courses</h2>
        <Card className="p-4">
          <CardContent>
            <p>English for Beginners</p>
            <Button className="mt-2">Enroll</Button>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Teachers</h2>
        <Card className="p-4">
          <CardContent>
            <p>Mr. Smith - Native Speaker</p>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Placement Test</h2>
        <Button onClick={handleTest}>Take Test</Button>
        {level && <p className="mt-2">Your level is: {level}</p>}
      </section>
    </div>
  );
}
