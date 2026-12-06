# -*- coding: utf-8 -*-
"""Build mkr_lesson.js (LESSON object) from the exported methodichka tasks + hand-written content."""
import json, random, re, sys
sys.path.insert(0, '/home/claude/site')
from content import *

RAW = json.load(open('/home/claude/site/raw.json', encoding='utf-8'))
ROWS = {r[1].replace('*', ''): r for r in json.load(open('/home/claude/scripts/appA.json', encoding='utf-8'))}
IMGMAP = {'З': 'сохранён', 'Зм': 'изменён', 'Пр': 'потерян', '–': 'образа нет'}
PRIMAP = {'калька': 'калька', 'інтернац.': 'интернационализм', 'транслітер.': 'транслитерация', 'семант.-опис.': 'описательный',
          'комбінований': 'комбинированный', 'контекст. диф.': 'контекстная дифференциация'}


def row(en):
    r = ROWS.get(en) or next(v for k, v in ROWS.items() if k.startswith(en + ' ('))
    assert r[7] in TYPES, (en, r[7])
    return dict(en=en, uk=r[3], type=r[7], slot=r[9], priem=PRIMAP[r[6]], status=r[10], img=IMGMAP[r[11]])


def shuf_opts(block, qi, right, wrong):
    rnd = random.Random(f'{block}-{qi}-mkr')
    opts = [right] + list(wrong)
    rnd.shuffle(opts)
    return opts, opts.index(right)


def mc_items(block, args):
    out = []
    for qi, it in enumerate(args[0]):
        if len(it) == 4:
            q, ri, allopts, _ = it
            out.append(dict(q=q, options=allopts, answer=ri))
        else:
            q, right, wrong = it
            opts, ai = shuf_opts(block, qi, right, wrong)
            out.append(dict(q=q, options=opts, answer=ai))
    return out


def sec(type_, title, instr, **kw):
    d = dict(type=type_, title=title, instructions=instr)
    d.update(kw)
    return d


INS = dict(
    mc='Выбери один ответ. Неправильные варианты похожи на правду, читай внимательно.',
    match='Нажми на правое слово, потом на пустую клетку напротив нужного левого (или перетащи).',
    tf='Выбери «верно» или «неверно». После проверки появится пояснение.',
    gaps='Нажми на слово внизу, потом на пропуск (или перетащи слово в пропуск).',
    short='Впиши коротко своими словами. Проверка гибкая: засчитывается, если есть ключевые слова. <b>Эталон появится после «Проверить»</b>; если ответила верно, но другими словами, нажми «Я ответила верно».',
    openans='Отвечай развёрнуто, как на защите. Автопроверки нет: после «Проверить» появится <b>эталонный ответ</b>, сверь по смыслу и отметь, совпало ли.',
    passport='Выбери в каждой клетке. После «Проверить» красные клетки покажут, где ошибка.',
)


def passport_sec(title, instr, cols, items):
    return sec('passport', title, instr, cols=cols, items=items)


def build_sections():
    S_ = []
    for bn in ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11']:
        meta = BLOCKS[bn]
        S_.append(dict(type='part', nav=meta['nav'], n=bn, pn=('ФИНАЛ' if bn == '11' else 'БЛОК ' + bn), icon=meta['icon'], title=meta['title'], text=meta['text']))
        S_.append(dict(type='rule', label='напоминалка', sticker=meta['icon'], title='Коротко, что надо помнить', html=REMIND[bn]))
        items = RAW[bn]['items']
        mcn = 0; matchn = 0
        for it in items:
            k, a = it['kind'], it['args']
            if k == 'mc':
                mcn += 1
                S_.append(sec('mcq', 'Тест' + (f' {mcn}' if sum(1 for x in items if x['kind'] == 'mc') > 1 else ''), INS['mc'], items=mc_items(bn, a)))
            elif k == 'match':
                matchn += 1
                S_.append(sec('match', 'Соединялка' + (f' {matchn}' if sum(1 for x in items if x['kind'] == 'match') > 1 else ''), INS['match'], pairs=a[0]))
            elif k == 'tf':
                S_.append(sec('tf', 'Верно или нет', INS['tf'], items=[dict(q=s, a=bool(v), w=e) for s, v, e in a[0]]))
            elif k == 'gaps':
                if it['kw'].get('bank', True) and (len(a) < 3 or a[2]):
                    S_.append(sec('dragwords', 'Заполни пропуски', INS['gaps'], items=[re.sub(r'\{(.+?)\}', r'[[\1]]', s) for s in a[0]]))
                else:
                    S_.append(sec('gapfill', 'Заполни пропуски', 'Впиши пропущенное.', items=[re.sub(r'\{(.+?)\}', r'[[\1]]', s) for s in a[0]]))
        # hand-made short answers
        if bn in SHORT:
            S_.append(sec('short', 'Короткие ответы: впиши сама', INS['short'], items=SHORT[bn]))
        # passports
        if bn == '1':
            spec = [('overfitting', 'М', 'P', 'описательный', 'изменён'), ('data mining', 'М', 'T', 'контекстная дифференциация', 'потерян'),
                    ('bag of words', 'М', 'D', 'калька', 'сохранён'), ('regression', 'Тн', 'T', 'интернационализм', 'образа нет'),
                    ('compute', 'Мт', 'I', 'описательный', 'потерян'), ('big data', 'Л', 'D', 'калька', 'образа нет')]
            its = []
            for en, t, sl, pr, im in spec:
                r = row(en); assert (r['type'], r['slot'], r['priem'], r['img']) == (t, sl, pr, im), (en, r)
                its.append(dict(t=f'<i>{en}</i> → «{r["uk"]}»', a=dict(type=t, slot=sl, priem=pr, img=im)))
            S_.append(passport_sec('Паспорт термина: тип, слот, приём, судьба образа', INS['passport'],
                [dict(k='type', name='Тип', opts=TYPES), dict(k='slot', name='Слот', opts=SLOTS), dict(k='priem', name='Приём', opts=PRIEMS), dict(k='img', name='Образ в укр.', opts=IMGS)], its))
        if bn == '4':
            key = [4, 1, 6, 2, 3, 5]
            S_.append(passport_sec('Расставь шаги по порядку', 'Какой шаг был по счёту (1–6)? Логика: ISO + Мінцифри → Google → тексты → подсчёт → проверка → принципы.',
                [dict(k='n', name='Шаг №', opts=['1', '2', '3', '4', '5', '6'])], [dict(t=ORDER_ROWS[i], a=dict(n=str(key[i]))) for i in range(6)]))
        if bn == '5':
            S_.append(passport_sec('Тип строения и число компонентов', 'Выбери тип строения и число компонентов.',
                [dict(k='s', name='Строение', opts=STRUCT), dict(k='n', name='Компонентов', opts=NCOMP)],
                [dict(t=f'<i>{en}</i>', a=dict(s=s, n=n)) for en, s, n in STRUCT_ROWS]))
        if bn == '6':
            its = []
            for en, t, im in FATE_ROWS:
                r = row(en); assert (r['type'], r['img']) == (t, im), (en, r)
                its.append(dict(t=f'<i>{en}</i> → «{r["uk"]}»', a=dict(type=t, img=im)))
            S_.append(passport_sec('Тип и судьба образа', INS['passport'],
                [dict(k='type', name='Тип', opts=TYPES), dict(k='img', name='Образ в укр.', opts=IMGS)], its))
        if bn == '10':
            for n_, chunk in enumerate([FULL_TERMS[:8], FULL_TERMS[8:]], 1):
                its = []
                for en in chunk:
                    r = row(en)
                    its.append(dict(t=f'<i>{en}</i> → «{r["uk"]}»', a=dict(type=r['type'], slot=r['slot'], priem=r['priem'], img=r['img'], status=r['status'])))
                S_.append(passport_sec(f'Разбери сам: полная строка приложения А ({n_}/2)', 'Заполни пять клеток для каждого термина, как в приложении А.',
                    [dict(k='type', name='Тип', opts=TYPES), dict(k='slot', name='Слот', opts=SLOTS), dict(k='priem', name='Приём', opts=PRIEMS), dict(k='img', name='Образ', opts=IMGS), dict(k='status', name='Статус', opts=STAT)], its))
        if bn == '3' or bn == '7':
            pass
        # vocabulary match inside block 10 (term <-> Ukrainian form)
        if bn == '10':
            pairs = []
            for en in VOCAB:
                r = row(en)
                assert ';' not in r['uk'], (en, r['uk'])
                pairs.append([f'<i>{en}</i>', f'«{r["uk"]}»'])
            S_.append(sec('match', 'Словарик: англ. термин и его украинская форма', INS['match'], pairs=pairs))
        # open answers
        for it in items:
            if it['kind'] == 'open':
                S_.append(sec('openans', 'Развёрнутые ответы (по-украински, как на защите)', INS['openans'], items=[dict(q=q, m=m) for q, m in it['args'][0]]))
    S_.append(dict(type='review', title='Работа над ошибками', instructions='Здесь собираются задания, где с первой попытки вышла ошибка. Нажми «Исправить», вернись к блоку и пройди ещё раз.'))
    return S_


LESSON = dict(
    id='mkr-defense-ai-terms',
    kicker='НУБіП · 035 Філологія · магістерська робота',
    titleHTML='Захист МКР:<br><em>терміносистема ШІ</em>',
    title='Защита МКР: терміносистема ШІ',
    subtitle='Напоминалка, тесты, короткие и развёрнутые ответы по каждому блоку. Короткие ответы проверяются гибко, развёрнутые сверяешь с эталоном сама.',
    stickers=['brain', 'books'],
    confetti=['star', 'sparkles', 'check', 'brain'],
    sections=build_sections(),
)

js = 'const LESSON = ' + json.dumps(LESSON, ensure_ascii=False) + ';\n'
open('/home/claude/site/mkr_lesson.js', 'w', encoding='utf-8').write(js)
tot = {}
for s_ in LESSON['sections']:
    n = len(s_.get('items', s_.get('pairs', []))) if s_['type'] not in ('part', 'rule', 'review') else 0
    tot[s_['type']] = tot.get(s_['type'], 0) + n
print(tot, len(js))
