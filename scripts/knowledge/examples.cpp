/*
 * The windows pictured in Haiku's interface guidelines, in Knowledge: for each
 * control, and for much else, one that does as they say and one that does not.
 * examples.sh builds it on Haiku and takes the pictures.
 *
 * examples <page>    opens a page of them, and prints each one's name and frame,
 *                    and where to click to open the menu that one is of
 */
#include <private/interface/AboutWindow.h>
#include <Application.h>
#include <Cursor.h>
#include <Box.h>
#include <Button.h>
#include <CheckBox.h>
#include <LayoutBuilder.h>
#include <ListView.h>
#include <MenuBar.h>
#include <MenuField.h>
#include <MenuItem.h>
#include <PopUpMenu.h>
#include <RadioButton.h>
#include <ScrollView.h>
#include <SeparatorView.h>
#include <Slider.h>
#include <StatusBar.h>
#include <StringView.h>
#include <TabView.h>
#include <TextControl.h>
#include <TextView.h>
#include <Window.h>
#include <private/shared/ToolBar.h>
#include <Bitmap.h>
#include <IconUtils.h>
#include <Resources.h>
#include <File.h>
#include <Roster.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <algorithm>
#include <functional>
#include <vector>

static const float kWidth = 340;
static const float kIn = B_USE_WINDOW_SPACING;

static BMessage* Msg() { return new BMessage('none'); }
static BButton* Button(const char* label) { return new BButton(label, Msg()); }
static BStringView* Text(const char* text) { return new BStringView(NULL, text); }

static BCheckBox* Check(const char* label, bool on)
{
	BCheckBox* box = new BCheckBox(label, Msg());
	box->SetValue(on);
	return box;
}

static BRadioButton* Radio(const char* label, bool on)
{
	BRadioButton* button = new BRadioButton(label, Msg());
	button->SetValue(on);
	return button;
}

static BMenuField* Field(const char* label, std::initializer_list<const char*> items)
{
	BPopUpMenu* menu = new BPopUpMenu("");
	for (const char* item : items)
		menu->AddItem(new BMenuItem(item, Msg()));
	menu->ItemAt(0)->SetMarked(true);
	return new BMenuField(label, menu);
}

static BSlider* Slide(const char* label, int32 value, const char* low, const char* high, int32 ticks)
{
	BSlider* slider = new BSlider(label, label, Msg(), 0, 10, B_HORIZONTAL);
	slider->SetValue(value);
	if (low != NULL)
		slider->SetLimitLabels(low, high);
	if (ticks > 0) {
		slider->SetHashMarks(B_HASH_MARKS_BOTTOM);
		slider->SetHashMarkCount(ticks);
	}
	return slider;
}

static BTextView* Prose(const char* text, float inset)
{
	BTextView* view = new BTextView("text");
	view->SetText(text);
	view->SetInsets(inset, inset, inset, inset);
	return view;
}

static BListView* List(std::initializer_list<const char*> items, int32 selected)
{
	BListView* list = new BListView("list");
	for (const char* item : items)
		list->AddItem(new BStringItem(item));
	if (selected >= 0)
		list->Select(selected);
	return list;
}

static BScrollView* Scrolled(BView* view, float height)
{
	view->SetExplicitMinSize(BSize(60, height));
	return new BScrollView("scroll", view, 0, false, true);
}

static BView* Form(std::initializer_list<const char*> labels)
{
	BView* view = new BView("form", B_WILL_DRAW);
	view->SetViewUIColor(B_PANEL_BACKGROUND_COLOR);
	BGridLayout* grid = new BGridLayout();
	view->SetLayout(grid);
	grid->SetInsets(B_USE_DEFAULT_SPACING);
	int32 row = 0;
	for (const char* label : labels) {
		BTextControl* control = new BTextControl(label, "", Msg());
		grid->AddItem(control->CreateLabelLayoutItem(), 0, row);
		grid->AddItem(control->CreateTextViewLayoutItem(), 1, row++);
	}
	grid->AddItem(BSpaceLayoutItem::CreateGlue(), 0, row, 2);
	grid->SetRowWeight(row, 1000);
	return view;
}

static BBox* Group(const char* label, BView* inside)
{
	BBox* box = new BBox(label);
	if (label[0] != 0)
		box->SetLabel(label);
	box->AddChild(inside);
	return box;
}

/* Mail's own icons, from its resources. */
static BBitmap* Icon(int32 id)
{
	static BResources* resources = NULL;
	if (resources == NULL) {
		BFile file("/boot/system/apps/Mail", B_READ_ONLY);
		resources = new BResources(&file);
	}
	size_t size;
	const void* data = resources->LoadResource(B_VECTOR_ICON_TYPE, id, &size);
	float side = std::max(16.0f, ceilf(be_plain_font->Size() * 1.7f));
	BBitmap* icon = new BBitmap(BRect(0, 0, side - 1, side - 1), B_RGBA32);
	if (data == NULL || BIconUtils::GetVectorIcon((const uint8*)data, size, icon) != B_OK)
		fprintf(stderr, "no icon %d\n", (int)id);
	return icon;
}

typedef BLayoutBuilder::Group<> Column;

struct Example {
	const char* name;
	std::function<BView*()> make;
};

static BView* Stack(std::function<void(Column&)> fill, float spacing = B_USE_DEFAULT_SPACING)
{
	BGroupView* view = new BGroupView(B_VERTICAL, spacing);
	Column column(view);
	column.SetInsets(kIn);
	fill(column);
	column.AddGlue();
	return view;
}

static BView* Row(std::initializer_list<BView*> views, bool right = true)
{
	BGroupView* row = new BGroupView(B_HORIZONTAL);
	if (right)
		row->GroupLayout()->AddItem(BSpaceLayoutItem::CreateGlue());
	for (BView* view : views)
		row->AddChild(view);
	if (!right)
		row->GroupLayout()->AddItem(BSpaceLayoutItem::CreateGlue());
	return row;
}

static const char* kLetter = "Dear Ana,\n\nThe garden is at its best in June. Come for "
	"a weekend, and bring your walking shoes.\n\nThe train takes two hours, and I can meet "
	"you at the station.\n\nThe roses are out already, and the plums will be ripe by the "
	"time you are here.\n\nYours,\nTom";

static BView* Tabs(bool good)
{
	BTabView* tabs = new BTabView("tabs", B_WIDTH_FROM_LABEL);
	if (good) {
		const char* names[] = { "General", "Accounts", "Signature" };
		for (const char* name : names)
			tabs->AddTab(Stack([&](Column& c) {
				c.Add(Check("Check for new mail at startup", true));
				c.Add(Check("Play a sound when mail arrives", false));
			}), new BTab());
		for (int32 i = 0; i < 3; i++)
			tabs->TabAt(i)->SetLabel(names[i]);
		return Stack([&](Column& c) {
			c.Add(tabs);
			c.Add(Row({ Button("Defaults"), Button("Revert") }, false));
		});
	}
	tabs->AddTab(Stack([&](Column& c) {
		c.Add(Check("Check for new mail at startup", true));
		c.Add(Check("Play a sound when mail arrives", false));
		c.Add(Row({ Button("Cancel"), Button("OK") }));
	}), new BTab());
	tabs->TabAt(0)->SetLabel("Settings");
	return Stack([&](Column& c) { c.Add(tabs); });
}

/* An alert's words, wrapped, over its buttons. */
static BView* Saying(const char* text, std::initializer_list<BView*> buttons)
{
	return Stack([&](Column& c) {
		BTextView* words = new BTextView("words");
		words->SetText(text);
		words->SetViewUIColor(B_PANEL_BACKGROUND_COLOR);
		words->SetLowUIColor(B_PANEL_BACKGROUND_COLOR);
		words->MakeEditable(false);
		words->MakeSelectable(false);
		words->SetExplicitMinSize(BSize(300, 60));
		words->SetExplicitMaxSize(BSize(B_SIZE_UNLIMITED, 60));
		c.Add(words);
		c.Add(Row(buttons));
	});
}

static BButton* Default(const char* label)
{
	BButton* button = Button(label);
	button->MakeDefault(true);
	return button;
}

static BButton* Disabled(BButton* button)
{
	button->SetEnabled(false);
	return button;
}

/* One with no label is a separator. */
struct Item { const char* label; char key; uint32 modifiers; bool marked; };

static BMenuItem* gOpen;

/* A menu bar, one of its menus to be opened, over a text. */
static BView* WithMenu(std::initializer_list<const char*> names, const char* open,
	std::initializer_list<Item> items, float height)
{
	BGroupView* all = new BGroupView(B_VERTICAL, 0);
	BMenuBar* bar = new BMenuBar("bar");
	for (const char* name : names) {
		BMenu* menu = new BMenu(name);
		bool opens = strcmp(name, open) == 0;
		if (opens) {
			for (const Item& item : items) {
				if (item.label == NULL) {
					menu->AddSeparatorItem();
					continue;
				}
				BMenuItem* one = new BMenuItem(item.label, Msg(), item.key, item.modifiers);
				one->SetMarked(item.marked);
				menu->AddItem(one);
			}
		} else
			menu->AddItem(new BMenuItem(name, Msg()));
		BMenuItem* title = new BMenuItem(menu);
		bar->AddItem(title);
		if (opens)
			gOpen = title;
	}
	all->AddChild(bar);
	all->AddChild(Scrolled(Prose(kLetter, 8), height));
	return all;
}

/* A plain square with a cursor of its own. */
class Under : public BView {
public:
	Under(BCursor* cursor) : BView("under", B_WILL_DRAW), fCursor(cursor)
	{
		SetViewColor(255, 255, 255);
		SetExplicitSize(BSize(47, 47));
	}
	void AttachedToWindow() { SetViewCursor(fCursor); }
private:
	BCursor* fCursor;
};

static BPopUpMenu* gMenu;
static BView* gUnder;

static std::vector<Example> Page(const char* page)
{
	if (strcmp(page, "1") == 0) return {
		{ "buttons-do", [] { return Stack([](Column& c) {
			c.Add(Text("Save the changes to “London weekend”?"));
			c.AddGlue();
			BButton* save = Button("Save");
			save->MakeDefault(true);
			c.Add(Row({ Button("Discard"), Button("Cancel"), save }));
		}); } },
		{ "buttons-dont", [] { return Stack([](Column& c) {
			c.Add(Text("Save the changes to “London weekend”?"));
			c.AddGlue();
			BButton* big = Button("OK");
			big->SetExplicitSize(BSize(110, 74));
			BButton* fancy = Button("Discard");
			BFont font(be_bold_font);
			font.SetSize(be_plain_font->Size() * 1.5);
			font.SetShear(105);
			fancy->SetFont(&font);
			c.Add(Row({ Button(""), fancy, big }));
		}); } },
		{ "checkboxes-do", [] { return Stack([](Column& c) {
			c.Add(Check("Show folders first", true)).Add(Check("Show hidden files", false))
				.Add(Check("Open each folder in its own window", true));
		}); } },
		{ "checkboxes-dont", [] { return Stack([](Column& c) {
			c.Add(Text("Paper size, one of:")).Add(Check("A4", true)).Add(Check("A5", false)).Add(Check("Letter", false));
		}); } },
		{ "radio-buttons-do", [] { return Stack([](Column& c) {
			c.Add(Text("Paper size:")).Add(Radio("A4", true)).Add(Radio("A5", false)).Add(Radio("Letter", false));
		}); } },
		{ "radio-buttons-dont", [] { return Stack([](Column& c) {
			c.Add(Radio("Show folders first", true));
		}); } },
		{ "control-groups-do", [] { return Stack([](Column& c) {
			c.Add(Group("Date", Stack([](Column& i) { i.Add(Radio("29 December 2026", true)).Add(Radio("2026-12-29", false)); }, B_USE_SMALL_SPACING)));
			c.Add(Group("Clock", Stack([](Column& i) { i.Add(Check("Show seconds", false)).Add(Check("Show the day of the week", true)); }, B_USE_SMALL_SPACING)));
		}); } },
		{ "control-groups-dont", [] { return Stack([](Column& c) {
			c.Add(Group("Settings", Stack([](Column& o) {
				o.Add(Group("Clock", Stack([](Column& i) {
					i.Add(Group("Seconds", Stack([](Column& s) { s.Add(Check("Show seconds", false)); }, 0)));
				}, 0)));
			}, 0)));
		}); } },
		{ "sliders-do", [] { return Stack([](Column& c) {
			c.Add(Slide("Double-click speed", 6, "Slow", "Fast", 11));
		}); } },
		{ "sliders-dont", [] { return Stack([](Column& c) {
			c.Add(Slide("Copying “London weekend”", 6, NULL, NULL, 0));
			c.Add(Row({ Button("Stop") }));
		}); } },
		{ "labels-do", [] { return Form({ "Name:", "Street:", "Town:" }); } },
		{ "labels-dont", [] { return Stack([](Column& c) {
			c.Add(Text("Enter the name, street and town below."));
			for (int i = 0; i < 3; i++) c.Add(new BTextControl(NULL, "", Msg()));
		}); } },
		{ "text-controls-do", [] {
			BView* form = Form({ "Name:", "Email:" });
			std::vector<const char*> values = { "Ana Whitfield", "ana.whitfield@example.com" };
			int i = 0;
			std::function<void(BView*)> fill = [&](BView* v) {
				if (BTextControl* t = dynamic_cast<BTextControl*>(v)) t->SetText(values[i++]);
				for (int32 n = 0; n < v->CountChildren(); n++) fill(v->ChildAt(n));
			};
			fill(form);
			return form;
		} },
		{ "text-controls-dont", [] { return Stack([](Column& c) {
			BTextControl* small = new BTextControl("Email:", "ana.whitfield@example.com", Msg());
			small->SetExplicitMaxSize(BSize(110, B_SIZE_UNSET));
			c.Add(Row({ small }, false));
			c.Add(new BTextControl(NULL, "We never share your email.", Msg()));
		}); } },
	};
	if (strcmp(page, "2") == 0) return {
		{ "text-views-do", [] { return Stack([](Column& c) {
			c.Add(Text("Message:")).Add(Scrolled(Prose(kLetter, 8), 110), 100);
		}, B_USE_SMALL_SPACING); } },
		{ "text-views-dont", [] { return Stack([](Column& c) {
			c.Add(Text("Subject:")).Add(Scrolled(Prose("The garden in June", 0), 110), 100);
		}, B_USE_SMALL_SPACING); } },
		{ "lists-do", [] { return Stack([](Column& c) {
			BListView* list = List({ "Amsterdam", "Berlin", "Copenhagen", "Dublin", "Edinburgh", "Florence", "Geneva", "Helsinki" }, 2);
			c.Add(Scrolled(list, 118), 100);
		}); } },
		{ "lists-dont", [] { return Stack([](Column& c) {
			BListView* list = List({ "Helsinki", "Berlin", "Geneva", "Amsterdam", "Florence", "Dublin", "Edinburgh", "Copenhagen" }, -1);
			BScrollView* scroll = Scrolled(list, 34);
			scroll->SetExplicitMaxSize(BSize(B_SIZE_UNLIMITED, 38));
			c.Add(scroll);
			c.AddGlue(100);
		}); } },
		{ "tabs-do", [] { return Tabs(true); } },
		{ "tabs-dont", [] { return Tabs(false); } },
		{ "scrollbars-do", [] { return Stack([](Column& c) { c.Add(Scrolled(Prose(kLetter, 8), 130), 100); }); } },
		{ "scrollbars-dont", [] { return Stack([](Column& c) {
			BView* form = Form({ "Name:", "Street:", "Town:", "Postcode:", "Country:", "Phone:", "Email:" });
			c.Add(Scrolled(form, 100), 100);
			c.Add(Row({ Button("Cancel"), Button("Add") }));
		}); } },
		{ "menu-fields-do", [] { return Stack([](Column& c) {
			c.Add(Row({ Field("Paper size:", { "A4", "A5", "Letter" }) }, false));
			c.Add(Row({ Field("Orientation:", { "Portrait", "Landscape" }) }, false));
		}); } },
		{ "menu-fields-dont", [] { return Stack([](Column& c) {
			c.Add(Row({ Field("", { "File" }), Field("", { "Edit" }), Field("", { "View" }) }, false));
			c.Add(Scrolled(Prose("Dear Ana,", 8), 40), 100);
		}); } },
		{ "progress-meters-do", [] { return Stack([](Column& c) {
			BStatusBar* bar = new BStatusBar("bar", "Copying “Big Buck Bunny”", "3 of 12");
			bar->SetMaxValue(12);
			bar->SetTo(3);
			c.Add(bar);
			c.Add(Row({ Button("Stop") }));
		}); } },
		{ "progress-meters-dont", [] { return Stack([](Column& c) {
			BStatusBar* bar = new BStatusBar("bar");
			bar->SetBarColor(make_color(255, 60, 160));
			bar->SetMaxValue(12);
			bar->SetTo(3);
			c.Add(bar);
			c.Add(Row({ Button("Stop") }));
		}); } },
		{ "toolbars-do", [] {
			BGroupView* all = new BGroupView(B_VERTICAL, 0);
			BToolBar* bar = new BToolBar();
			bar->AddAction(Msg(), all, Icon(315), "New message", "New", false);
			bar->AddAction(Msg(), all, Icon(318), "Reply", "Reply", false);
			bar->AddAction(Msg(), all, Icon(310), "Forward", "Forward", false);
			bar->AddGlue();
			all->AddChild(bar);
			all->AddChild(new BSeparatorView(B_HORIZONTAL));
			all->AddChild(Scrolled(Prose(kLetter, 8), 80));
			return (BView*)all;
		} },
		{ "toolbars-dont", [] {
			BGroupView* all = new BGroupView(B_VERTICAL, 0);
			int32 icons[2][8] = { { 301, 302, 303, 304, 305, 306, 307, 308 }, { 309, 311, 312, 313, 314, 316, 317, 320 } };
			for (auto& row : icons) {
				BToolBar* bar = new BToolBar();
				for (int32 id : row) bar->AddAction(Msg(), all, Icon(id), NULL, NULL, false);
				bar->AddGlue();
				all->AddChild(bar);
				all->AddChild(new BSeparatorView(B_HORIZONTAL));
			}
			all->AddChild(Scrolled(Prose(kLetter, 8), 50));
			return (BView*)all;
		} },
	};
	if (strcmp(page, "5") == 0) return {
		{ "language-do", [] { return Saying("The disk “Photos” is full. Delete some files from it, and try again.", { Default("OK") }); } },
		{ "language-dont", [] { return Saying("Write failed: no space left on volume /Photos (0x80006007).", { Default("OK") }); } },
		{ "layout-do", [] { return Form({ "Name:", "Street:", "City:", "State:", "Zip code:" }); } },
		{ "layout-dont", [] { return Form({ "Zip code:", "State:", "Name:", "City:", "Street:" }); } },
		{ "feedback-do", [] { return Stack([](Column& c) {
			BStatusBar* bar = new BStatusBar("bar", "Converting “Holiday”", "4 minutes left");
			bar->SetMaxValue(10);
			bar->SetTo(6);
			c.Add(bar);
			c.Add(Row({ Button("Stop") }));
		}); } },
		{ "feedback-dont", [] { return Stack([](Column& c) {
			c.Add(Text("Convert “Holiday”"));
			c.Add(Row({ Button("Go") }));
		}); } },
		{ "errors-hard-do", [] { return Stack([](Column& c) {
			c.Add(Text("Choose a city:"));
			c.Add(Scrolled(List({ "Amsterdam", "Berlin", "Copenhagen", "Dublin", "Edinburgh" }, -1), 70), 100);
			c.Add(Row({ Button("Cancel"), Disabled(Button("OK")) }));
		}); } },
		{ "errors-hard-dont", [] { return Saying("Error: you did not choose a city. You must choose a city before you click OK.", { Default("OK") }); } },
		{ "fitts-do", [] {
			BGroupView* all = new BGroupView(B_VERTICAL, 0);
			BToolBar* bar = new BToolBar();
			bar->AddAction(Msg(), all, Icon(315), NULL, "New", true);
			bar->AddAction(Msg(), all, Icon(318), NULL, "Reply", true);
			bar->AddAction(Msg(), all, Icon(310), NULL, "Forward", true);
			bar->AddGlue();
			all->AddChild(bar);
			all->AddChild(new BSeparatorView(B_HORIZONTAL));
			all->AddChild(Scrolled(Prose(kLetter, 8), 70));
			return (BView*)all;
		} },
		{ "fitts-dont", [] {
			BGroupView* all = new BGroupView(B_VERTICAL, 0);
			BToolBar* bar = new BToolBar();
			for (int32 id : { 315, 318, 310 }) bar->AddAction(Msg(), all, Icon(id), NULL, NULL, false);
			bar->AddGlue();
			all->AddChild(bar);
			all->AddChild(new BSeparatorView(B_HORIZONTAL));
			all->AddChild(Scrolled(Prose(kLetter, 8), 88));
			return (BView*)all;
		} },
		{ "messages-do", [] { return Saying("MyMailApp could not check your e-mail. The mail server did not respond when contacted. Try checking your Internet connection with your web browser.", { Default("OK") }); } },
		{ "messages-dont", [] { return Saying("System Error 0x80004005 (02147467259). Unspecified error.", { Default("OK") }); } },
		{ "contractions-do", [] { return Stack([](Column& c) { c.Add(Check("Always show this message", true)); c.Add(Row({ Default("OK") })); }); } },
		{ "contractions-dont", [] { return Stack([](Column& c) { c.Add(Check("Don’t show this message again", false)); c.Add(Row({ Default("OK") })); }); } },
	};
	if (strcmp(page, "6") == 0) return {
		{ "capitals-do", [] { return Stack([](Column& c) {
			c.Add(Check("Check spelling as you type", true)).Add(Check("Show Tracker’s hidden files", false)); }); } },
		{ "capitals-dont", [] { return Stack([](Column& c) {
			c.Add(Check("Check Spelling As You Type", true)).Add(Check("SHOW Tracker’s Hidden files", false)); }); } },
		{ "fonts-do", [] { return Stack([](Column& c) {
			BStringView* head = Text("London weekend");
			BFont font(be_bold_font);
			font.SetSize(be_plain_font->Size() * 1.2);
			head->SetFont(&font);
			c.Add(head).Add(Text("Four days in spring, by train.")).Add(Check("Remind me a week before", true));
		}); } },
		{ "fonts-dont", [] { return Stack([](Column& c) {
			BStringView* head = Text("London weekend");
			BFont font(be_bold_font);
			font.SetSize(be_plain_font->Size() * 1.9);
			font.SetShear(110);
			head->SetFont(&font);
			BStringView* line = Text("Four days in spring, by train.");
			BFont fixed(be_fixed_font);
			fixed.SetSize(be_plain_font->Size() * 1.3);
			line->SetFont(&fixed);
			BCheckBox* box = Check("Remind me a week before", true);
			BFont small(be_plain_font);
			small.SetSize(be_plain_font->Size() * 0.7);
			box->SetFont(&small);
			c.Add(head).Add(line).Add(box);
		}); } },
		{ "alerts-do", [] { return Saying("“London weekend” has changes that are not saved.", { Button("Discard changes"), Default("Save changes") }); } },
		{ "alerts-dont", [] { return Saying("“London weekend” has changes that are not saved. Quit without saving them?", { Button("No"), Default("Yes") }); } },
		{ "settings-do", [] { return Stack([](Column& c) {
			c.Add(Check("Allow text to be selected with the keyboard", true));
			c.Add(Row({ Field("Default account:", { "Home", "Work" }) }, false));
			c.Add(Row({ Button("Defaults"), Button("Revert") }, false));
		}); } },
		{ "settings-dont", [] { return Stack([](Column& c) {
			c.Add(Check("Move system caret with focus/selection changes", true));
			c.Add(Check("Use Ins key for paste", false)).Add(Check("Confirm program quit", true));
			c.Add(Row({ Button("Cancel"), Default("OK") }));
		}); } },
	};
	if (strcmp(page, "menu-edit") == 0) return { { page, [] { return WithMenu({ "Program", "File", "Edit" }, "Edit", {
		{ "Undo", 'Z' }, { "Redo", 'Z', B_SHIFT_KEY }, {}, { "Cut", 'X' }, { "Copy", 'C' }, { "Paste", 'V' } }, 150); } } };
	if (strcmp(page, "menu-help") == 0) return { { page, [] { return WithMenu({ "File", "Edit", "Help" }, "Help", {
		{ "Open manual…" }, {}, { "Show tooltips", 0, 0, true }, {}, { "Go to the MyApp website" } }, 175); } } };
	if (strcmp(page, "menu-font") == 0) return { { page, [] { return WithMenu({ "File", "Edit", "Font" }, "Font", {
		{ "Choose font and size…" }, {}, { "Normal", 0, 0, true }, { "Bold" }, { "Italics" }, { "Bold italics" }, { "Strikeout" }, { "Underline" } }, 175); } } };
	if (strcmp(page, "menu-ellipsis") == 0) return { { page, [] { return WithMenu({ "File", "Edit" }, "File", {
		{ "New", 'N' }, { "Open…", 'O' }, {}, { "Save", 'S' }, { "Save as…", 'S', B_SHIFT_KEY }, {}, { "Close", 'W' } }, 165); } } };
	/* A menu is open in each: one at a time. */
	bool good = strcmp(page, "3") == 0;
	return { { good ? "pop-up-menus-do" : "pop-up-menus-dont", [good] { return Stack([good](Column& c) {
		gMenu = new BPopUpMenu("menu", false, false);
		for (const char* item : { "Open", "Rename", "Duplicate" })
			gMenu->AddItem(new BMenuItem(item, Msg()));
		gMenu->AddSeparatorItem();
		gMenu->AddItem(new BMenuItem("Move to Trash", Msg()));
		if (good) {
			gUnder = List({ "Budget", "Garden plan", "London weekend", "Reading list" }, 1);
			c.Add(Scrolled(gUnder, 150), 100);
		} else {
			gUnder = Button("Actions");
			c.Add(Row({ gUnder }, false));
			c.Add(BSpaceLayoutItem::CreateVerticalStrut(112));
		}
	}); } } };
}

/* A window of each look, printed with its frame. */
static void Looks()
{
	struct { const char* name; window_look look; const char* says; } looks[] = {
		{ "look-document", B_DOCUMENT_WINDOW_LOOK, "Document" },
		{ "look-titled", B_TITLED_WINDOW_LOOK, "Titled" },
		{ "look-floating", B_FLOATING_WINDOW_LOOK, "Floating" },
		{ "look-modal", B_MODAL_WINDOW_LOOK, "Modal" },
		{ "look-bordered", B_BORDERED_WINDOW_LOOK, "Bordered" },
		{ "look-borderless", B_NO_BORDER_WINDOW_LOOK, "Borderless" },
	};
	float x = 700;
	for (auto& each : looks) {
		BWindow* window = new BWindow(BRect(x, 300, x + 149, 389), each.says, each.look, B_NORMAL_WINDOW_FEEL,
			B_QUIT_ON_WINDOW_CLOSE | B_AVOID_FOCUS);
		window->SetLayout(new BGroupLayout(B_VERTICAL, 0));
		BGroupView* inside = new BGroupView(B_VERTICAL);
		inside->SetExplicitMaxSize(BSize(B_SIZE_UNLIMITED, B_SIZE_UNLIMITED));
		BStringView* says = Text(each.says);
		says->SetExplicitAlignment(BAlignment(B_ALIGN_HORIZONTAL_CENTER, B_ALIGN_VERTICAL_CENTER));
		BLayoutBuilder::Group<>(inside).AddGlue().Add(says).AddGlue();
		if (each.look == B_DOCUMENT_WINDOW_LOOK)
			window->AddChild(new BScrollView("scroll", inside, 0, true, true, B_NO_BORDER));
		else
			window->AddChild(inside);
		window->Show();
		snooze(100000);
		window->Lock();
		BRect all = window->DecoratorFrame();
		window->Unlock();
		printf("%s %d %d %d %d wall\n", each.name, (int)all.left, (int)all.top, all.IntegerWidth() + 1,
			all.IntegerHeight() + 1);
		x += 180;
	}
}

/* An About window, as BAboutWindow makes it. */
static void About()
{
	BAboutWindow* window = new BAboutWindow("Garden Planner", "application/x-vnd.sente-knowledge-examples");
	window->AddDescription("Plans a garden, bed by bed.");
	window->SetVersion("1.2");
	window->AddCopyright(2026, "Ana Whitfield");
	window->Show();
	snooze(300000);
	window->Lock();
	BRect all = window->DecoratorFrame();
	window->Unlock();
	printf("about %d %d %d %d wall\n", (int)all.left, (int)all.top, all.IntegerWidth() + 1, all.IntegerHeight() + 1);
}

/* The cursors, each over a square of its own. */
static void Cursors()
{
	struct { const char* name; BCursorID id; } cursors[] = {
		{ "cursor-default", B_CURSOR_ID_SYSTEM_DEFAULT }, { "cursor-text", B_CURSOR_ID_I_BEAM },
		{ "cursor-link", B_CURSOR_ID_FOLLOW_LINK },
		{ "cursor-grab", B_CURSOR_ID_GRAB }, { "cursor-not-allowed", B_CURSOR_ID_NOT_ALLOWED },
		{ "cursor-cross", B_CURSOR_ID_CROSS_HAIR }, { "cursor-progress", B_CURSOR_ID_PROGRESS },
	};
	BWindow* window = new BWindow(BRect(700, 300, 1200, 400), "Cursors", B_TITLED_WINDOW,
		B_QUIT_ON_WINDOW_CLOSE | B_AUTO_UPDATE_SIZE_LIMITS);
	window->SetLayout(new BGroupLayout(B_HORIZONTAL, 0));
	std::vector<BView*> views;
	for (auto& each : cursors) {
		views.push_back(new Under(new BCursor(each.id)));
		window->AddChild(views.back());
	}
	window->Show();
	snooze(300000);
	window->Lock();
	for (size_t i = 0; i < views.size(); i++) {
		BRect at = views[i]->ConvertToScreen(views[i]->Bounds());
		printf("%s %d %d 48 48\n", cursors[i].name, (int)at.left, (int)at.top);
	}
	window->Unlock();
}

int main(int argc, char** argv)
{
	BApplication app("application/x-vnd.sente-knowledge-examples");
	struct { const char* name; void (*open)(); } alone[] = { { "looks", Looks }, { "about", About }, { "cursors", Cursors } };
	for (auto& page : alone) {
		if (argc > 1 && strcmp(argv[1], page.name) == 0) {
			page.open();
			fflush(stdout);
			app.Run();
			return 0;
		}
	}
	std::vector<Example> examples = Page(argc > 1 ? argv[1] : "1");
	float x = 20, y = 90, tallest = 0;
	for (size_t i = 0; i < examples.size(); i += 2) {
		size_t many = std::min<size_t>(2, examples.size() - i);
		BWindow* pair[2];
		float height = 0;
		for (size_t n = 0; n < many; n++) {
			pair[n] = new BWindow(BRect(0, 0, kWidth - 1, 100), examples[i + n].name, B_TITLED_WINDOW,
				B_QUIT_ON_WINDOW_CLOSE | B_NOT_RESIZABLE | B_NOT_ZOOMABLE);
			pair[n]->SetLayout(new BGroupLayout(B_VERTICAL, 0));
			pair[n]->AddChild(examples[i + n].make());
			BLayout* layout = pair[n]->GetLayout();
			float least = layout->HasHeightForWidth() ? 0 : layout->PreferredSize().height;
			if (layout->HasHeightForWidth())
				layout->GetHeightForWidth(kWidth - 1, NULL, NULL, &least);
			height = std::max(height, least);
		}
		if (x + many * (kWidth + 20) > 1900) {
			x = 20;
			y += tallest + 50;
			tallest = 0;
		}
		for (size_t n = 0; n < many; n++) {
			pair[n]->SetSizeLimits(kWidth - 1, kWidth - 1, 20, 1000);
			pair[n]->ResizeTo(kWidth - 1, ceilf(height));
			pair[n]->MoveTo(x, y);
			pair[n]->Show();
			printf("%s %d %d %d %d\n", examples[i + n].name, (int)x, (int)y, (int)kWidth, (int)ceilf(height) + 1);
			x += kWidth + 20;
		}
		tallest = std::max(tallest, height);
	}
	if (gOpen != NULL) {
		snooze(300000);
		BMenu* bar = gOpen->Menu();
		bar->LockLooper();
		BRect at = bar->ConvertToScreen(gOpen->Frame());
		bar->UnlockLooper();
		printf("click %d %d\n", (int)(at.left + at.right) / 2, (int)(at.top + at.bottom) / 2);
	}
	fflush(stdout);
	if (gMenu != NULL) {
		snooze(500000);
		gUnder->LockLooper();
		BPoint at = gUnder->ConvertToScreen(dynamic_cast<BButton*>(gUnder) != NULL
			? gUnder->Bounds().LeftBottom() : BPoint(90, 28));
		gUnder->UnlockLooper();
		gMenu->Go(at, false, true, true);
	}
	app.Run();
}
