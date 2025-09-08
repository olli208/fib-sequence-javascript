import { useState } from 'react'
import { isFibonacci, clearSubsequenceinRows, clearSubsequenceInColumns } from './util'
import './App.css'

const GRID_SIZE = 50;
const testSequence = [1, 2, 3, 4, 5, 6, 7, 8, 9]

function App() {
  const [currentCell, setCurrentCell] = useState(null)
  const [grid, setGrid] = useState(() => {
    return Array.from({ length: GRID_SIZE }, () =>
      Array.from({ length: GRID_SIZE }, () => 0)
    );
  });

  const handleCellClick = (rowIndex, colIndex) => {
    setCurrentCell({ rowIndex, colIndex })
    setGrid((currentGrid) => {
      const updateCurrentGrid = currentGrid.map((row, idx) => {
        const rowCopy = [...row];

        if (idx === rowIndex) {
          rowCopy.forEach((val, index) => {
            rowCopy[index] = ++val;
          });
        } else {
          rowCopy[colIndex] = ++rowCopy[colIndex];
        }

        if (rowCopy.every(val => val === rowCopy[0])) return rowCopy

        return clearSubsequenceinRows(rowCopy, testSequence)
      });

      return clearSubsequenceInColumns(updateCurrentGrid, testSequence)
    })
  }

  const getCellClassName = (rowIndex, colIndex, cell) => {
    const styling = {
      isClicked: 'active',
      isFibonacci: 'green'
    }

    const green = cell !== 0 && isFibonacci(cell) ? styling['isFibonacci'] : null;

    return [green].join("")
  }

  return (
    <>
      {grid.map((row, rowIndex) => (
        <div key={rowIndex} id={`row-${rowIndex}`} className={`row`}>
          {row.map((cell, colIndex) => (
            <div
              key={colIndex}
              id={`col-${colIndex}`}
              className={`cell ${getCellClassName(rowIndex, colIndex, cell)}`}
              onClick={(event) => handleCellClick(rowIndex, colIndex, event)}
            >
              {cell ?? "0"}
            </div>
          ))}
        </div>
      ))}

      <style jsx>{`
        .grid {
          display: flex;
          flex-direction: column;
          width: 100%;
          max-height: 90vh;
          overflow: auto;
        }
        .row {
          display: flex;
        }

        .row.active{
          color: yellow;
        }

        .cell {
          width: 18px;
          height: 18px;
          border: .5px solid #ccc;
          text-align: center;
          line-height: 18px;
          font-size: 12px;
          cursor: pointer;
        }

        .cell.active {
        color: pink;
        }

        .cell.green {
        color: green;
        }
      `}</style>
    </>
  )
}

export default App
