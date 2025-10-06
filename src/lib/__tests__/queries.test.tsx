import { waitFor } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import { useCharactersData } from '@/lib/queries';
import { characterSearchDefaults } from '@/lib/schemas';
import { expectToBeDefined, renderHook } from '@/test/testUtils';

describe('Query Hooks', () => {
  it('Should fetch data successfully', async () => {
    const { result } = renderHook(() => useCharactersData(characterSearchDefaults));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expectToBeDefined(result.current.data?.results);
    expectToBeDefined(result.current.data.info);

    const { results, info } = result.current.data;

    expect(results.length).toEqual(20);
    expect(info.pages).toEqual(11);
    expect(results[0].name).toEqual('Rick Sanchez');
  });

  it('Should filter by name', async () => {
    const { result } = renderHook(() =>
      useCharactersData({ ...characterSearchDefaults, name: 'Morty Smith' }),
    );

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expectToBeDefined(result.current.data?.results);

    const { results } = result.current.data;

    expect(results.length).toEqual(1);
    expect(results[0].id).toEqual(2);
  });

  it('Should filter by status', async () => {
    const { result } = renderHook(() =>
      useCharactersData({ ...characterSearchDefaults, status: 'alive' }),
    );

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expectToBeDefined(result.current.data?.results);

    const { results } = result.current.data;

    expect(results.length).toEqual(20);
    expect(results[0].id).toEqual(1);
    expect(results[0].status).toEqual('Alive');
  });

  it('Should handle page size', async () => {
    const { result } = renderHook(() =>
      useCharactersData({ ...characterSearchDefaults, pageSize: 10 }),
    );

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expectToBeDefined(result.current.data?.results);
    expectToBeDefined(result.current.data.info);

    expect(result.current.data.info.pages).toEqual(22);
    expect(result.current.data.results.length).toEqual(10);
  });

  it('Should handle empty result', async () => {
    const { result } = renderHook(() =>
      useCharactersData({ ...characterSearchDefaults, name: 'foobar' }),
    );

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });
  });
});
