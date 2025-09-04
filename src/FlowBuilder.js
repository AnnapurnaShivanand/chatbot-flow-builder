import React, { useState, useCallback } from "react";
import ReactFlow, {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  Background,
  Controls,
} from "reactflow";
import "reactflow/dist/style.css";
import TextNode from "./TextNode";

const nodeTypes = { messageNode: TextNode };

export default function FlowBuilder() {
  const [nodes, setNodes] = useState([
    {
      id: "1",
      type: "messageNode",
      position: { x: 100, y: 50 },
      data: { label: "Start Message" },
    },
  ]);
  const [edges, setEdges] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);

  // Node changes
  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  // Edge changes
  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  // Connect nodes
  const onConnect = useCallback(
    (params) => {
      const alreadyHasEdge = edges.some((e) => e.source === params.source);
      if (!alreadyHasEdge) {
        setEdges((eds) => addEdge(params, eds));
      } else {
        alert("❌ Each node can have only one outgoing connection");
      }
    },
    [edges]
  );

  // Add new node
  const addNode = () => {
    const newNode = {
      id: `${+new Date()}`,
      type: "messageNode",
      position: { x: Math.random() * 300, y: Math.random() * 300 },
      data: { label: "New Message" },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  // Save flow as JSON
  const saveFlow = () => {
    const flow = { nodes, edges };
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(flow, null, 2));
    const downloadAnchorNode = document.createElement("a");
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "flow.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    alert("✅ Flow saved as flow.json");
  };

  // Load flow from JSON
  const loadFlow = (event) => {
    const fileReader = new FileReader();
    fileReader.onload = (e) => {
      const loadedFlow = JSON.parse(e.target.result);
      setNodes(loadedFlow.nodes || []);
      setEdges(loadedFlow.edges || []);
      alert("📂 Flow loaded successfully!");
    };
    fileReader.readAsText(event.target.files[0]);
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <div
        style={{
          width: 250,
          padding: 10,
          borderRight: "1px solid #ccc",
          background: "#f7f7f7",
        }}
      >
        {!selectedNode ? (
          <>
            <h3>Nodes Panel</h3>
            <button onClick={addNode} style={{ width: "100%", margin: "5px 0" }}>
              ➕ Add Message Node
            </button>
          </>
        ) : (
          <>
            <h3>Settings Panel</h3>
            <input
              type="text"
              value={selectedNode.data.label}
              onChange={(e) => {
                setNodes((nds) =>
                  nds.map((n) =>
                    n.id === selectedNode.id
                      ? { ...n, data: { ...n.data, label: e.target.value } }
                      : n
                  )
                );
                setSelectedNode((prev) => ({
                  ...prev,
                  data: { label: e.target.value },
                }));
              }}
              style={{ width: "100%", padding: "6px" }}
            />
          </>
        )}

        <button
          onClick={saveFlow}
          style={{
            marginTop: "20px",
            background: "green",
            color: "white",
            padding: "10px",
            border: "none",
            width: "100%",
            cursor: "pointer",
          }}
        >
          💾 Save Flow
        </button>

        <input
          type="file"
          accept="application/json"
          onChange={loadFlow}
          style={{ marginTop: "10px", width: "100%" }}
        />
      </div>

      {/* Canvas */}
      <div style={{ flex: 1 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={(event, node) => setSelectedNode(node)}
          fitView
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}
