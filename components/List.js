import React from "react";
import { Draggable } from "@hello-pangea/dnd";
import CardComponent from "./Card";

export default function List({ list }) {
  return (
    <div>
      {Array.isArray(list.cards) &&
  list.cards
    .filter(Boolean) 
    .map((card, index) => (
      <Draggable draggableId={card.id} index={index} key={card.id}>

       {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.draggableProps}
              {...provided.dragHandleProps}
              style={{
                marginBottom: "8px",
                padding: "8px",
                borderRadius: "6px",
                background: "#fff",
                boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                ...provided.draggableProps.style,
              }}
            >
              <CardComponent card={card} />
            </div>
          )}
        </Draggable>
      ))}
    </div>
  );
}
