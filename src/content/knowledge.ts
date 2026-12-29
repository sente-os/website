export interface Document {
  id: string;
  title: string;
  /** What it is, in a line. */
  what: string;
  about: string;
  by: string;
  source: string;
  licence: { name: string; text: string };
  /** In order; each is a file in knowledge/<id>/, and is not a link until there is one. */
  chapters: { id: string; title: string; says: string }[];
}

export const knowledge = {
  title: "Knowledge",
  says: "A library of guides, references and articles on BeOS and Haiku.",
};

const mit = `Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;

export const documents: Document[] = [
  {
    id: "hig",
    title: "Haiku Human Interface Guidelines",
    what: "How an app for Haiku should look and behave.",
    about:
      "Haiku’s own guide to designing an app: what good software does, what people expect of it on Haiku, and how each window, menu and control is meant to be used.",
    by: "DarkWyrm and other contributors to Haiku",
    source: "https://www.haiku-os.org/docs/HIG/index.xml",
    licence: { name: "MIT licence", text: mit },
    chapters: [
      { id: "designing-software", title: "How to design software good", says: "Who an app is for, what they do with it, and how." },
      { id: "good-software", title: "Qualities of good software", says: "Everyday language, a natural layout, feedback and forgiveness." },
      { id: "conventions", title: "Conventions of Haiku", says: "Where settings go, how files open, and how an app fits in." },
      { id: "input", title: "Getting input from the user", says: "The mouse, keyboard shortcuts, and controls that are easy to hit." },
      { id: "data-exchange", title: "Passing data between applications", says: "Drag and drop, the clipboard and Replicants." },
      { id: "text", title: "Use of text in the GUI", says: "Error messages, capitals, fonts and the command line." },
      { id: "branding", title: "Branding", says: "Icons, About windows and other pictures." },
      { id: "cursors", title: "Cursors", says: "The cursors Haiku has, and when to make another." },
      { id: "menus", title: "Menus, menu bars and menu fields", says: "What to call items, how to group them, and what each menu holds." },
      { id: "windows", title: "Windows", says: "Which kind to use, and its name, size and place." },
      { id: "special-windows", title: "Special purpose windows", says: "Alerts, search, settings, and opening and saving files." },
      { id: "controls", title: "Controls", says: "What each control is for, and what to do and not do with it." },
      { id: "good-errors", title: "How to make a good error", says: "Messages that help, and some that do not." },
    ],
  },
];
