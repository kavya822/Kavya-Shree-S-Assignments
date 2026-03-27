import React, { useState } from "react";

const folderData = {
  name: "root",
  type: "folder",
  children: [
    {
      name: "Documents",
      type: "folder",
      children: [
        { name: "Resume.pdf", type: "file" },
        { name: "Notes.txt", type: "file" },
      ],
    },
    {
      name: "Images",
      type: "folder",
      children: [
        { name: "photo1.jpg", type: "file" },
        { name: "photo2.png", type: "file" },
      ],
    },
    { name: "todo.txt", type: "file" },
  ],
};

function Folder({ data }) {
  const [isOpen, setIsOpen] = useState(false);

  if (data.type === "file") {
    return <div style={{ marginLeft: "20px" }}>📄 {data.name}</div>;
  }

  return (
    <div style={{ marginLeft: "20px" }}>
      <div onClick={() => setIsOpen(!isOpen)} style={{ cursor: "pointer" }}>
        📁 {data.name}
      </div>

      {isOpen &&
        data.children.map((item, index) => <Folder key={index} data={item} />)}
    </div>
  );
}

function FolderArchitect() {
  return (
    <div>
      <h2>Folder Architect</h2>
      <Folder data={folderData} />
    </div>
  );
}

export default FolderArchitect;
