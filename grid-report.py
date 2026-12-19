"""ByteQuest · read-only microgrid replay. Python 3.8 or later. No dependencies.

Run python3 exercise.py in the extracted Microgrid folder. Inspect captures.json
alongside the register map. Write the three functions marked TODO and re-run.
The captures are generated from the game's fictional device simulator.
"""
import json
from pathlib import Path


def crc16(data):
    """Compute the RTU checksum, low byte first on the wire."""
    crc = 65535
    for byte in data:
        crc ^= byte
        for _ in range(8):
            crc = (crc >> 1) ^ (0xA001 if crc & 1 else 0)
    return crc.to_bytes(2, 'little')


def read_words(row, unit, function, offset, quantity):
    """Verify a saved exchange before interpreting any of its readings."""
    if not 0 <= row['age_seconds'] <= 15:
        raise ValueError('stale sample')
    request = bytes.fromhex(row['request'])
    reply = bytes.fromhex(row['reply'])
    if not reply:
        raise ValueError('timeout')
    for frame in (request, reply):
        if len(frame) < 5 or frame[-2:] != crc16(frame[:-2]):
            raise ValueError('bad frame')
    expected = bytes([unit, function]) + offset.to_bytes(2, 'big') + quantity.to_bytes(2, 'big')
    if request[:-2] != expected or reply[0] != unit:
        raise ValueError('wrong device or field')
    if reply[1] == function + 128:
        raise ValueError('exception response')
    if reply[1] != function or reply[2] != quantity * 2 or len(reply) != 5 + quantity * 2:
        raise ValueError('wrong function or length')
    return [int.from_bytes(reply[i:i + 2], 'big') for i in range(3, len(reply) - 2, 2)]


def signed_power(word):
    """TODO 1. Decode a 16-bit word. Values from 32768 encode negative power."""
    # BEGIN ANSWER
    return word - 65536 if word >= 32768 else word
    # END ANSWER


def battery(soc, soh, low, high):
    """TODO 2. Return (SOC %, SOH %, cell spread in mV). Reject invalid pairs.

    Both percentages are in tenths, from 0 through 1000. Cell values are
    unsigned. Reject a reversed range or 65535 by raising ValueError.
    """
    # BEGIN ANSWER
    if not (0 <= soc <= 1000 and 0 <= soh <= 1000 and 0 <= low <= high < 65535):
        raise ValueError('invalid battery sample')
    return soc / 10, soh / 10, high - low
    # END ANSWER


def report(rows):
    """TODO 3. Combine the readings. Return an eight-item list in this order.

    PV W, signed PCS W, signed grid W, calculated load W, SOC %, SOH %,
    cell spread in mV, irradiance in W/m².

    The calculated load is PV plus both signed powers. Reject missing PV
    or sunlight (65535), bad weather quality (not 1) and a disagreement
    of over 20 W with the separate load measurement. Raise ValueError.
    """
    pv, = read_words(rows['pv'], 11, 4, 100, 1)
    pcs, = read_words(rows['pcs'], 12, 3, 200, 1)
    charge, health = read_words(rows['pack'], 13, 4, 300, 2)
    low, high = read_words(rows['cells'], 13, 4, 302, 2)
    grid, measured = read_words(rows['ems'], 14, 3, 400, 2)
    sun, quality = read_words(rows['weather'], 15, 4, 500, 2)
    # BEGIN ANSWER
    if pv == 65535 or sun == 65535 or quality != 1:
        raise ValueError('missing data')
    pcs_w, grid_w = signed_power(pcs), signed_power(grid)
    load = pv + pcs_w + grid_w
    if abs(load - measured) > 20:
        raise ValueError('check load meter')
    soc, soh, spread = battery(charge, health, low, high)
    return [pv, pcs_w, grid_w, load, soc, soh, spread, sun]
    # END ANSWER


if __name__ == '__main__':
    snapshots = json.loads(Path(__file__).with_name('captures.json').read_text('utf-8'))
    checks = [
        ('Charge direction', signed_power(64336), -1200),
        ('Discharge direction', signed_power(1650), 1650),
        ('Battery readings', battery(735, 960, 3330, 3355), (73.5, 96.0, 25)),
        ('Day', report(snapshots['day']), [4820, -1200, -820, 2800, 73.5, 96.0, 25, 810]),
        ('Night', report(snapshots['night']), [0, 1650, 450, 2100, 68.0, 96.0, 19, 0]),
    ]
    for name in ('damaged', 'stale', 'timeout', 'mixed'):
        try:
            report(snapshots[name])
        except ValueError as error:
            print(name, 'rejected', error)
        else:
            checks.append(('Reject '+name, False, True))
    for label, got, want in checks:
        print('OK' if got == want else 'Check', label, 'expected', want, 'got', got)
    if any(got != want for _, got, want in checks):
        raise SystemExit(1)
    print('All microgrid checks passed.')
