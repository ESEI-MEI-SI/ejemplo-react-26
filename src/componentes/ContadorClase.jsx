import React from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";

export default class ContadorClase extends React.Component {
  constructor(props) {
    super(props);
    this.state = { valor: 0 };
  }

  incrementar = () => {
    this.setState((anterior) => ({ valor: anterior.valor + 1 }));
  };

  decrementar = () => {
    this.setState((anterior) => ({ valor: anterior.valor - 1 }));
  };

  render() {
    return (
      <div className="grid">
        <div className="col-12 md:col-6">
          <Card title="Contador implementado como Clase" className="mb-3">
            <p className="mb-3">Valor actual: {this.state.valor}</p>
            <div className="flex gap-2">
              <Button
                label="-1"
                icon="pi pi-minus"
                severity="secondary"
                onClick={this.decrementar}
              />
              <Button
                label="+1"
                icon="pi pi-plus"
                onClick={this.incrementar}
              />
            </div>
          </Card>
        </div>
      </div>
    );
  }
}
