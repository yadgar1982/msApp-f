
import React, { useEffect, useReducer } from "react";
import { Modal, Button } from "antd";
import {
  CloseOutlined,
  CalculatorOutlined,
} from "@ant-design/icons";
import "./Calculator.css";

// ============================================
// HELPERS
// ============================================

const formatNumber = (value) => {
  if (!Number.isFinite(value)) return "Error";

  const rounded =
    Math.round((value + Number.EPSILON) * 100) / 100;

  return rounded.toFixed(2);
};

const calculate = (first, second, operator) => {
  switch (operator) {
    case "+":
      return first + second;

    case "−":
      return first - second;

    case "×":
      return first * second;

    case "÷":
      return second === 0 ? NaN : first / second;

    default:
      return second;
  }
};

const getInitialState = (initialValue = "") => {
  const value = String(initialValue ?? "").trim();

  return {
    display:
      value !== "" && Number.isFinite(Number(value))
        ? value
        : "0",

    previousValue: null,
    operator: null,
    waitingForOperand: false,
    expression: "",
    resultShown: false,
  };
};

// ============================================
// CALCULATOR REDUCER
// ============================================

const calculatorReducer = (state, action) => {
  switch (action.type) {
    case "RESET":
      return getInitialState(action.value);

    case "CLEAR":
      return getInitialState();

    // ----------------------------------------
    // NUMBER
    // ----------------------------------------

    case "NUMBER": {
      const number = action.value;

      if (state.display === "Error") {
        return {
          ...state,
          display: number,
          waitingForOperand: false,
          expression: "",
          resultShown: false,
        };
      }

      if (state.waitingForOperand || state.resultShown) {
        return {
          ...state,
          display: number,
          waitingForOperand: false,
          expression: state.resultShown
            ? ""
            : state.expression,
          resultShown: false,
        };
      }

      if (
        state.display === "0" ||
        state.display === "0.00"
      ) {
        return {
          ...state,
          display: number,
        };
      }

      if (state.display === "-0") {
        return {
          ...state,
          display: `-${number}`,
        };
      }

      return {
        ...state,
        display: state.display + number,
      };
    }

    // ----------------------------------------
    // DECIMAL
    // ----------------------------------------

    case "DECIMAL": {
      if (
        state.display === "Error" ||
        state.waitingForOperand ||
        state.resultShown
      ) {
        return {
          ...state,
          display: "0.",
          waitingForOperand: false,
          expression: state.resultShown
            ? ""
            : state.expression,
          resultShown: false,
        };
      }

      if (state.display.includes(".")) {
        return state;
      }

      return {
        ...state,
        display: state.display + ".",
      };
    }

    // ----------------------------------------
    // OPERATOR
    // ----------------------------------------

    case "OPERATOR": {
      const inputValue = Number(state.display);

      if (!Number.isFinite(inputValue)) {
        return state;
      }

      let firstValue = inputValue;

      // Support chained calculations.
      if (
        state.operator &&
        !state.waitingForOperand &&
        state.previousValue !== null
      ) {
        firstValue = calculate(
          state.previousValue,
          inputValue,
          state.operator
        );

        if (!Number.isFinite(firstValue)) {
          return {
            ...state,
            display: "Error",
            previousValue: null,
            operator: null,
            waitingForOperand: true,
            expression: "",
            resultShown: false,
          };
        }
      }

      return {
        ...state,
        display: formatNumber(firstValue),
        previousValue: firstValue,
        operator: action.value,
        waitingForOperand: true,
        expression: `${formatNumber(firstValue)} ${action.value}`,
        resultShown: false,
      };
    }

    // ----------------------------------------
    // EQUALS
    // ----------------------------------------

    case "EQUALS": {
      if (
        !state.operator ||
        state.previousValue === null ||
        state.waitingForOperand
      ) {
        return state;
      }

      const secondValue = Number(state.display);

      if (!Number.isFinite(secondValue)) {
        return state;
      }

      const result = calculate(
        state.previousValue,
        secondValue,
        state.operator
      );

      return {
        ...state,
        display: formatNumber(result),
        previousValue: null,
        operator: null,
        waitingForOperand: false,
        expression: `${formatNumber(
          state.previousValue
        )} ${state.operator} ${formatNumber(secondValue)} =`,
        resultShown: true,
      };
    }

    // ----------------------------------------
    // BACKSPACE
    // ----------------------------------------

    case "BACKSPACE": {
      if (
        state.waitingForOperand ||
        state.display === "Error" ||
        state.resultShown
      ) {
        return {
          ...state,
          display: "0",
          waitingForOperand: false,
          resultShown: false,
        };
      }

      const next = state.display.slice(0, -1);

      return {
        ...state,
        display:
          !next || next === "-" ? "0" : next,
      };
    }

    // ----------------------------------------
    // SIGN
    // ----------------------------------------

    case "TOGGLE_SIGN": {
      if (
        state.display === "0" ||
        state.display === "Error"
      ) {
        return state;
      }

      return {
        ...state,
        display: state.display.startsWith("-")
          ? state.display.slice(1)
          : `-${state.display}`,
        waitingForOperand: false,
        resultShown: false,
      };
    }

    // ----------------------------------------
    // PERCENTAGE
    // ----------------------------------------

    case "PERCENTAGE": {
      if (state.display === "Error") {
        return state;
      }

      return {
        ...state,
        display: formatNumber(
          Number(state.display) / 100
        ),
        waitingForOperand: false,
        resultShown: false,
      };
    }

    default:
      return state;
  }
};

// ============================================
// CALCULATOR COMPONENT
// ============================================

const Calculator = ({
  open,
  onClose,
  onUse,
  initialValue = "",
}) => {
  const [state, dispatch] = useReducer(
    calculatorReducer,
    initialValue,
    getInitialState
  );

  const { display, expression } = state;

  // ==========================================
  // RESET WHEN OPENED
  // ==========================================

  useEffect(() => {
    if (!open) return;

    dispatch({
      type: "RESET",
      value: initialValue,
    });
  }, [open, initialValue]);

  // ==========================================
  // KEYBOARD SUPPORT
  // ==========================================

  useEffect(() => {
    if (!open) return;

    const handleKeyboard = (event) => {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }

      const { key, code } = event;

      const prevent = () => {
        event.preventDefault();
        event.stopPropagation();
      };

      // Numbers
      if (
        /^[0-9]$/.test(key) ||
        /^Numpad[0-9]$/.test(code)
      ) {
        prevent();

        dispatch({
          type: "NUMBER",
          value: /^[0-9]$/.test(key)
            ? key
            : code.replace("Numpad", ""),
        });

        return;
      }

      // Decimal
      if (
        key === "." ||
        code === "NumpadDecimal"
      ) {
        prevent();
        dispatch({ type: "DECIMAL" });
        return;
      }

      // Addition
      if (
        key === "+" ||
        code === "NumpadAdd"
      ) {
        prevent();
        dispatch({
          type: "OPERATOR",
          value: "+",
        });
        return;
      }

      // Subtraction
      if (
        key === "-" ||
        key === "−" ||
        code === "NumpadSubtract"
      ) {
        prevent();
        dispatch({
          type: "OPERATOR",
          value: "−",
        });
        return;
      }

      // Multiplication
      if (
        key === "*" ||
        key.toLowerCase() === "x" ||
        code === "NumpadMultiply"
      ) {
        prevent();
        dispatch({
          type: "OPERATOR",
          value: "×",
        });
        return;
      }

      // Division
      if (
        key === "/" ||
        code === "NumpadDivide"
      ) {
        prevent();
        dispatch({
          type: "OPERATOR",
          value: "÷",
        });
        return;
      }

      // Equals
      if (
        key === "Enter" ||
        key === "=" ||
        code === "NumpadEnter"
      ) {
        prevent();
        dispatch({ type: "EQUALS" });
        return;
      }

      // Backspace
      if (key === "Backspace") {
        prevent();
        dispatch({ type: "BACKSPACE" });
        return;
      }

      // Clear
      if (key.toLowerCase() === "c") {
        prevent();
        dispatch({ type: "CLEAR" });
        return;
      }

      // Close
      if (key === "Escape") {
        prevent();
        onClose?.();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyboard,
      true
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyboard,
        true
      );
    };
  }, [open, onClose]);

  // ==========================================
  // USE AMOUNT
  // ==========================================

  const handleUseAmount = () => {
    const amount = Number(display);

    if (
      display.trim() === "" ||
      display === "Error" ||
      !Number.isFinite(amount)
    ) {
      return;
    }

    onUse?.(formatNumber(amount));
    onClose?.();
  };

  // ==========================================
  // BUTTONS
  // ==========================================

  const buttons = [
    {
      label: "AC",
      type: "utility",
      action: () => dispatch({ type: "CLEAR" }),
    },
    {
      label: "⌫",
      type: "utility",
      action: () => dispatch({ type: "BACKSPACE" }),
    },
    {
      label: "%",
      type: "utility",
      action: () => dispatch({ type: "PERCENTAGE" }),
    },
    {
      label: "÷",
      type: "operator",
      action: () =>
        dispatch({
          type: "OPERATOR",
          value: "÷",
        }),
    },

    ...["7", "8", "9"].map((number) => ({
      label: number,
      action: () =>
        dispatch({
          type: "NUMBER",
          value: number,
        }),
    })),

    {
      label: "×",
      type: "operator",
      action: () =>
        dispatch({
          type: "OPERATOR",
          value: "×",
        }),
    },

    ...["4", "5", "6"].map((number) => ({
      label: number,
      action: () =>
        dispatch({
          type: "NUMBER",
          value: number,
        }),
    })),

    {
      label: "−",
      type: "operator",
      action: () =>
        dispatch({
          type: "OPERATOR",
          value: "−",
        }),
    },

    ...["1", "2", "3"].map((number) => ({
      label: number,
      action: () =>
        dispatch({
          type: "NUMBER",
          value: number,
        }),
    })),

    {
      label: "+",
      type: "operator",
      action: () =>
        dispatch({
          type: "OPERATOR",
          value: "+",
        }),
    },

    {
      label: "±",
      type: "utility",
      action: () =>
        dispatch({ type: "TOGGLE_SIGN" }),
    },

    {
      label: "0",
      action: () =>
        dispatch({
          type: "NUMBER",
          value: "0",
        }),
    },

    {
      label: ".",
      action: () => dispatch({ type: "DECIMAL" }),
    },

    {
      label: "=",
      type: "equals",
      action: () => dispatch({ type: "EQUALS" }),
    },
  ];

  // ==========================================
  // DISPLAY
  // ==========================================

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      centered
      width={400}
      closeIcon={<CloseOutlined />}
      className="financial-calculator-modal"
      destroyOnHidden
      keyboard={false}
    >
      <div className="financial-calculator">

        {/* HEADER */}

        <div className="calculator-heading">
          <div className="calculator-heading-icon">
            <CalculatorOutlined />
          </div>

          <div className="calculator-heading-content">
            <h2>Financial Calculator</h2>
            <p>Quick, simple and accurate calculations</p>
          </div>
        </div>

        {/* DISPLAY */}

        <div className="calculator-display">

          {/* First amount and operator / expression */}

          <div
            className="calculator-expression"
            dir="ltr"
          >
            {expression || "\u00A0"}
          </div>

          {/* Current amount / result */}

          <div className="calculator-current">
            <input
              type="text"
              inputMode="none"
              dir="ltr"
              readOnly
              value={display}
              aria-label="Calculator display"
            />
          </div>

        </div>

        {/* KEYPAD */}

        <div className="calculator-keypad">
          {buttons.map((button, index) => (
            <button
              key={index}
              type="button"
              className={`calculator-key ${button.type || ""}`}
              onClick={button.action}
            >
              {button.label}
            </button>
          ))}
        </div>

        {/* USE AMOUNT */}

        <Button
          type="primary"
          block
          size="large"
          className="calculator-use-button"
          onClick={handleUseAmount}
          disabled={
            display.trim() === "" ||
            display === "Error" ||
            !Number.isFinite(Number(display))
          }
        >
          Use Amount
        </Button>

        {/* FOOTER */}

        <div className="calculator-footer">
          <span>Financial Calculator</span>
          <span>Enter = Calculate · ESC = Close</span>
        </div>

      </div>
    </Modal>
  );
};

export default Calculator;
