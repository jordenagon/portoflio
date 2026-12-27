/* ---------------------------------------------------------------
   YOUR PORTFOLIO CONTENT. This is the only file you need to edit.

   To add a project: copy one { ... } block inside PROJECTS, change the
   text, and put its pictures in the img folder. The page, the menu and
   the project list update themselves.

   draft: true   hides a project until you are ready to show it.
   Empty ""      hides that line, so nothing unfinished ever shows.
   --------------------------------------------------------------- */

const PROFILE = {
  name: "Jorden Agoncillo",
  intro: "I build digital hardware at both ends of the stack: a CMOS adder drawn transistor by transistor, and a 32-bit processor that runs machine code.",
  school: "University of California, Riverside",
  email: "",       // "you@example.com"
  linkedin: "",    // "https://www.linkedin.com/in/..."
  github: "",      // "https://github.com/..."
  resume: "",      // "https://..." link to your resume
  hero: { src: "img/adder-cell-layout.png", alt: "Physical layout of a 28-transistor CMOS full adder", caption: "My full adder layout: 28 transistors in a 90 nm process" }
};

const SKILLS = [
  { name: "Custom IC design", items: "Transistor-level CMOS, full-custom layout, hierarchical design, DRC and LVS debugging, parasitic extraction, transient simulation", project: "adder" },
  { name: "IC design tools", items: "Synopsys Custom Compiler, IC Validator, StarRC, HSPICE, PrimeSim, WaveView", project: "adder" },
  { name: "Computer architecture", items: "MIPS instruction set, single-cycle datapath, control and ALU decoding, register file and memory integration", project: "mips" },
  { name: "Digital logic", items: "Truth tables, gate-level design, multiplexers, comparators, Logisim simulation", project: "mips" }
];

const PROJECTS = [
  {
    id: "adder",
    draft: false,
    title: "4-bit ripple-carry adder",
    menu: "4-bit adder",
    summary: "A full adder taken from transistors to verified layout, then reused four times to add 4-bit numbers.",
    context: "Course project, EECS 168",
    date: "November 2026",
    tools: "Synopsys Custom Compiler, IC Validator, StarRC, HSPICE, PrimeSim",
    facts: [
      { value: "28", label: "transistors in each full adder" },
      { value: "112", label: "transistors in the 4-bit adder" },
      { value: "512", label: "input combinations simulated" },
      { value: "90 nm", label: "process, at 1.2 V" }
    ],
    demo: "adder",
    sections: [
      {
        title: "Build the cell from its equations",
        text: "I turned the sum and carry equations into complementary pull-up and pull-down networks: 14 PMOS and 14 NMOS devices, including the two output inverters. The sum stage reuses the inverted carry, so the carry is computed once.",
        figure: { src: "img/adder-cell-schematic.png", alt: "Transistor-level schematic of the full adder", caption: "Full adder schematic: carry stage on the left, sum stage on the right" }
      },
      {
        title: "Lay out one cell, then repeat it",
        text: "I drew the cell by hand with its power rails along the top and bottom edges. Four copies sit side by side, sharing VDD and VSS, and each carry output is routed to the next cell's input.",
        figure: { src: "img/adder-4bit-layout.png", alt: "Layout of four full adder cells side by side", caption: "4-bit layout: four identical cells, with the carry routed between them" }
      },
      {
        title: "Debug until layout matches schematic",
        text: "The first LVS runs reported mismatched nets, shorts and swapped transistor pins. I traced them back to the layout and swapped the A and CIN pins to match the schematic. Both the cell and the 4-bit adder then passed DRC and LVS.",
        figure: { src: "img/adder-4bit-lvs.png", alt: "LVS result PASS, DRC and extraction CLEAN", caption: "IC Validator result for the 4-bit adder" }
      },
      {
        title: "Simulate with real wiring effects",
        text: "I extracted the layout's parasitic resistance and capacitance, then ran the transient simulation again. All 512 combinations of A, B and carry-in give the correct sum and carries, before and after extraction.",
        figure: { src: "img/adder-4bit-waves.png", alt: "Post-layout waveforms of carries, sums and inputs over 2 microseconds", caption: "Post-layout waveforms: carries, sums and inputs over about 2 µs" }
      }
    ],
    scope: "The lab set the process, transistor count and device widths, and gave a placement hint for the diffusion areas. The transistor networks, wiring, routing, debugging and verification are my work.",
    next: "Measure the worst-case delay from C0 to C4 before and after layout, to show what the wiring costs in speed."
  },

  {
    id: "mips",
    draft: false,
    title: "Single-cycle MIPS processor",
    menu: "MIPS processor",
    summary: "A 32-bit processor that fetches, decodes and completes one instruction every clock cycle.",
    context: "Course project, CS 161",
    date: "November 2026",
    tools: "Logisim",
    facts: [
      { value: "8", label: "instructions supported" },
      { value: "9", label: "control signals decoded" },
      { value: "5", label: "ALU operations" },
      { value: "32-bit", label: "datapath" }
    ],
    demo: "mips",
    sections: [
      {
        title: "Connect the whole datapath",
        text: "I integrated the program counter, instruction memory, register file, ALU and data memory. Multiplexers choose the destination register, the second ALU operand, the write-back value and the next PC, including the branch target.",
        figure: { src: "img/mips-datapath.png", alt: "Complete single-cycle MIPS datapath in Logisim", caption: "Complete datapath, stopped on the first load of the test program" }
      },
      {
        title: "Choose the ALU operation",
        text: "A second decoder combines ALUOp with the instruction's function code to select add, subtract, AND, OR or set-less-than. Loads and stores always add to form an address, and branches always subtract to compare.",
        figure: { src: "img/mips-alu-control.png", alt: "Gate-level ALU control circuit", caption: "ALU control: one row of gates for each operation" }
      },
      {
        title: "Test the parts, then run a program",
        text: "I checked the control unit with each supported opcode first. Then I ran a machine-code test program and read the register file: $t0 to $t6 finished at 0, 1, 2, 3, 4, 5 and 1.",
        figure: { src: "img/mips-registers.png", alt: "Register file after the test program", caption: "Register file after the program finished" }
      }
    ],
    scope: "The lab supplied a starter circuit with hints for the first decoder and ALU control rows. I completed the decoding and control logic and wired the processor together.",
    next: "Add ADDI and J, and enable register writes only for R-format and LW, so an unsupported opcode can't change a register."
  },

  /* Ready to fill in: Lab 2. Add your results and pictures, then set draft to false. */
  {
    id: "ring-oscillator",
    draft: true,
    title: "CMOS ring oscillator",
    menu: "Ring oscillator",
    summary: "",
    context: "Course project, EECS 168",
    date: "",
    tools: "Synopsys Custom Compiler, IC Validator, StarRC, HSPICE",
    facts: [
      { value: "5", label: "inverter stages" },
      { value: "", label: "oscillation frequency, post-layout" }
    ],
    demo: "",
    sections: [
      { title: "", text: "", figure: { src: "img/your-picture.png", alt: "", caption: "" } }
    ],
    scope: "",
    next: ""
  }
];
