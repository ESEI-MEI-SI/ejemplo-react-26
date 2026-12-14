import { useState } from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";

export default function ContadorFuncion() {
  const [valor, setValor] = useState(0);

  const incrementar = () => setValor((v) => v + 1);
  const decrementar = () => setValor((v) => v - 1);

  return (
    <div className="grid">
      <div className="col-12 md:col-6">
        <Card title="Contador implementado como Función + Hooks">
          <p className="mb-3">Valor actual: {valor}</p>
          <div className="flex gap-2">
            <Button
              label="-1"
              icon="pi pi-minus"
              severity="secondary"
              onClick={decrementar}
            />
            <Button
              label="+1"
              icon="pi pi-plus"
              onClick={incrementar}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
